import Link from "next/link";
import { notFound } from "next/navigation";
import { BodyWord, Filing, Flash, MinuteChip, PageIntro, ShareLine } from "@/components/bits";
import { canEditNote, canViewNote } from "@/lib/access";
import { prisma } from "@/lib/db";
import { displayDay, one } from "@/lib/format";
import { deleteNote } from "@/server/note-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Note" };

export default async function NotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.bodyNote.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } } },
  });
  if (!note || !canViewNote(user, note.userId)) notFound();
  const editable = canEditNote(user, note.userId);
  return (
    <div>
      <PageIntro
        kicker={note.user.name}
        title={displayDay(note.satOn)}
        lede="The minutes and the body word are what you entered. The filing and the share line are what BODY_NOTE wrote."
      />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <article className="sheet">
        <p><MinuteChip minutes={note.minutes} /> <BodyWord word={note.bodyWord} /></p>
        <p>{note.note}</p>
      </article>
      <article className="share-card">
        <h2>Filed line</h2>
        <p><Filing filing={note.filing} /></p>
        <p><ShareLine line={note.shareLine} /></p>
      </article>
      {editable ? (
        <div className="actions">
          <Link className="btn" href={`/ledger/${note.id}/edit`}>Edit</Link>
          <form action={deleteNote}>
            <input type="hidden" name="id" value={note.id} />
            <input type="hidden" name="surface" value="desk" />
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
