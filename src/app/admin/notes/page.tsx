import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { SHARE_LINE } from "@/lib/filing";
import { requirePermission } from "@/server/session";
import type { Prisma } from "@prisma/client";

export const metadata = { title: "Office notes" };

export default async function AdminNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; word?: string; share?: string }>;
}) {
  await requirePermission("notes.read.all");
  const query = await searchParams;
  const word = one(query.word).trim();
  const share = one(query.share);
  const where: Prisma.BodyNoteWhereInput = {};
  if (word) where.bodyWord = { contains: word };
  if (share === "yes") where.shareLine = SHARE_LINE;
  if (share === "no") where.shareLine = "";
  const notes = await prisma.bodyNote.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ satOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <div>
      <PageIntro kicker="Notes" title="Every note on the install." lede="Staff can edit notes. Role changes and account deletion stay with an admin." />
      <Flash saved={one(query.saved)} />
      <p><Link className="btn" href="/admin/notes/new">New note</Link></p>
      <form className="filters" method="get">
        <label>
          Body word
          <input name="word" defaultValue={word} />
        </label>
        <label>
          Share line
          <select name="share" defaultValue={share}>
            <option value="">Any</option>
            <option value="yes">Present</option>
            <option value="no">Absent</option>
          </select>
        </label>
        <button className="btn" type="submit">Filter</button>
      </form>
      <NoteTable notes={notes} base="/admin/notes" showPerson />
    </div>
  );
}
