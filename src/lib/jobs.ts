import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { BODY_NOTE, SHARE_LINE, linesFor } from "@/lib/filing";
import { noteEnabled } from "@/lib/settings";

type NotePayload = { noteId?: string; userId?: string };

export type JobOutcome = { skipped: boolean; message: string };

function parsePayload(payload: string): NotePayload {
  try {
    const parsed = JSON.parse(payload) as NotePayload;
    return {
      noteId: typeof parsed.noteId === "string" ? parsed.noteId : undefined,
      userId: typeof parsed.userId === "string" ? parsed.userId : undefined,
    };
  } catch {
    return {};
  }
}

async function fileOne(
  note: {
    id: string;
    satOn: string;
    minutes: number;
    bodyWord: string;
    note: string;
    filing: string;
    shareLine: string;
    userId: string;
    user: { notifyOnNote: boolean };
  },
  actorId: string | null,
) {
  const next = linesFor(note.minutes, note.bodyWord, note.note);
  const shareArrived = note.shareLine !== SHARE_LINE && next.shareLine === SHARE_LINE;
  await prisma.bodyNote.update({
    where: { id: note.id },
    data: { filing: next.filing, shareLine: next.shareLine },
  });
  if (shareArrived && note.user.notifyOnNote) {
    await prisma.notification.create({
      data: {
        userId: note.userId,
        title: SHARE_LINE,
        body: `BODY_NOTE filed ${next.filing} for ${note.satOn}. ${SHARE_LINE}`,
      },
    });
  }
  const shareBit = next.shareLine ? ` Share line present.` : ` No share line.`;
  await writeAudit(
    actorId,
    "note.file",
    "BodyNote",
    note.id,
    `Filed "${next.filing}" for ${note.satOn}.${shareBit}`,
  );
  return next;
}

export async function applyBodyNote(payload: string, actorId: string | null): Promise<JobOutcome> {
  const parsed = parsePayload(payload);
  const enabled = await noteEnabled();

  if (parsed.noteId) {
    const note = await prisma.bodyNote.findUnique({
      where: { id: parsed.noteId },
      include: { user: { select: { notifyOnNote: true, email: true } } },
    });
    if (!note) throw new Error("That note is no longer on the ledger.");
    if (!enabled) {
      await writeAudit(
        actorId,
        "note.file.skip",
        "BodyNote",
        note.id,
        `Skipped ${note.satOn} because noteEnabled is off.`,
      );
      return {
        skipped: true,
        message: `Skipped ${note.satOn} because noteEnabled is off. BODY_NOTE did not file the minutes or the body word.`,
      };
    }
    const next = await fileOne(note, actorId);
    const shareBit = next.shareLine ? `Share line: ${next.shareLine}` : "No share line.";
    return { skipped: false, message: `Filed "${next.filing}" for ${note.satOn}. ${shareBit}` };
  }

  if (parsed.userId) {
    const person = await prisma.user.findUnique({ where: { id: parsed.userId } });
    if (!person) throw new Error("That person is no longer on this install.");
    const notes = await prisma.bodyNote.findMany({
      where: { userId: parsed.userId },
      include: { user: { select: { notifyOnNote: true } } },
      orderBy: { satOn: "asc" },
    });
    if (!enabled) {
      await writeAudit(
        actorId,
        "note.file.skip",
        "User",
        person.id,
        `Skipped ${notes.length} notes for ${person.email} because noteEnabled is off.`,
      );
      return {
        skipped: true,
        message: `Skipped ${notes.length} notes for ${person.email} because noteEnabled is off. Stored lines were left unchanged.`,
      };
    }
    let shared = 0;
    for (const note of notes) {
      const next = await fileOne(note, actorId);
      if (next.shareLine) shared += 1;
    }
    return {
      skipped: false,
      message: `Filed minutes and body words for ${notes.length} notes belonging to ${person.email}. Share lines: ${shared}.`,
    };
  }

  throw new Error("BODY_NOTE needs a noteId or a userId.");
}

async function samePending(payload: NotePayload) {
  const pending = await prisma.job.findMany({
    where: { type: BODY_NOTE, status: "pending" },
    select: { payload: true },
  });
  return pending.some((job) => {
    const parsed = parsePayload(job.payload);
    if (payload.noteId) return parsed.noteId === payload.noteId && !parsed.userId;
    if (payload.userId) return parsed.userId === payload.userId && !parsed.noteId;
    return false;
  });
}

export async function enqueueBodyNote(createdById: string, payload: NotePayload, runAt = new Date()) {
  if (!payload.noteId && !payload.userId) return null;
  if (await samePending(payload)) return null;
  return prisma.job.create({
    data: {
      type: BODY_NOTE,
      payload: JSON.stringify(payload),
      status: "pending",
      runAt,
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0, skipped: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      if (job.type !== BODY_NOTE) {
        throw new Error(`No handler is registered for job type ${job.type}.`);
      }
      const outcome = await applyBodyNote(job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: {
          status: outcome.skipped ? "skipped" : "completed",
          result: outcome.message.slice(0, 4000),
          lastError: "",
        },
      });
      if (outcome.skipped) summary.skipped += 1;
      else summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
