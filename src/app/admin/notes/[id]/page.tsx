import Link from "next/link";
import { notFound } from "next/navigation";
import { BodyWord, Filing, Flash, MinuteChip, PageIntro, ShareLine } from "@/components/bits";
import { prisma } from "@/lib/db";
import { displayDay, one } from "@/lib/format";
import { can } from "@/lib/permissions";
import { deleteNote } from "@/server/note-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office note" };

export default async function AdminNotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("notes.read.all");
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.bodyNote.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } } },
  });
  if (!note) notFound();
  return (
    <div>
      <PageIntro kicker={note.user.email} title={`${displayDay(note.satOn)} · ${note.user.name}`} lede={note.note} />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <article className="sheet">
        <p><MinuteChip minutes={note.minutes} /> <BodyWord word={note.bodyWord} /></p>
        <p><Filing filing={note.filing} /></p>
        <p><ShareLine line={note.shareLine} /></p>
      </article>
      {can(actor, "notes.write.all") ? (
        <div className="actions">
          <Link className="btn" href={`/admin/notes/${note.id}/edit`}>Edit</Link>
          <form action={deleteNote}>
            <input type="hidden" name="id" value={note.id} />
            <input type="hidden" name="surface" value="admin" />
            <label className="check">
              <input type="checkbox" name="confirm" />
              <span>Confirm removal</span>
            </label>
            <button className="btn btn-ghost" type="submit">Remove note</button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
