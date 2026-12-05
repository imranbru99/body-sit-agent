"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditNote, canWriteAllNotes, canWriteNotes, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueBodyNote, processDueJobs } from "@/lib/jobs";
import type { FormState } from "@/lib/types";
import { noteSurface, parseNote } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/ledger");
  revalidatePath("/chips");
  revalidatePath("/words");
  revalidatePath("/share");
  revalidatePath("/plain");
  revalidatePath("/week");
  revalidatePath("/notifications");
  revalidatePath("/admin");
  revalidatePath("/admin/notes");
  revalidatePath("/admin/jobs");
}

export async function saveNote(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteNotes(actor)) return { error: "Your role cannot edit notes." };

  const parsed = parseNote(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const surface = noteSurface(formData.get("surface"));
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };

  const detail = `${parsed.data.satOn}: ${parsed.data.minutes} minutes, ${parsed.data.bodyWord}.`;

  if (id) {
    const existing = await prisma.bodyNote.findUnique({ where: { id } });
    if (!existing) return { error: "That note is no longer on the ledger." };
    if (!canEditNote(actor, existing.userId)) return { error: "You can edit only your own notes." };
    const userId = canWriteAllNotes(actor) ? ownerId : existing.userId;
    await prisma.bodyNote.update({
      where: { id },
      data: { ...parsed.data, userId },
    });
    await writeAudit(actor.id, "note.update", "BodyNote", id, detail);
    await enqueueBodyNote(actor.id, { noteId: id });
    await processDueJobs();
    refresh();
    redirect(surface === "admin" ? `/admin/notes/${id}?saved=1` : `/ledger/${id}?saved=1`);
  }

  const created = await prisma.bodyNote.create({
    data: { ...parsed.data, userId: ownerId, filing: "", shareLine: "" },
  });
  await writeAudit(actor.id, "note.create", "BodyNote", created.id, detail);
  await enqueueBodyNote(actor.id, { noteId: created.id });
  await processDueJobs();
  refresh();
  redirect(surface === "admin" ? `/admin/notes/${created.id}?saved=1` : `/ledger/${created.id}?saved=1`);
}

export async function deleteNote(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const surface = noteSurface(formData.get("surface"));
  const note = await prisma.bodyNote.findUnique({ where: { id } });
  if (!note) redirect(surface === "admin" ? "/admin/notes" : "/ledger");
  if (!canEditNote(actor, note.userId)) redirect("/forbidden");
  if (formData.get("confirm") !== "on") {
    redirect(surface === "admin" ? `/admin/notes/${id}?error=confirm` : `/ledger/${id}?error=confirm`);
  }
  await prisma.bodyNote.delete({ where: { id } });
  await writeAudit(actor.id, "note.delete", "BodyNote", id, `Removed ${note.minutes} minutes, ${note.bodyWord}, on ${note.satOn}.`);
  refresh();
  redirect(surface === "admin" ? "/admin/notes?saved=1" : "/ledger?saved=1");
}
