import { Flash, PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Ledger" };

export default async function LedgerPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; word?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const word = one(query.word).trim();
  const where = visibleNotes(user, word ? { bodyWord: { contains: word } } : {});
  const notes = await prisma.bodyNote.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ satOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <div>
      <PageIntro
        kicker="Ledger"
        title="Minutes, a body word, and the note."
        lede="Each row is one sitting note. The filing and the share line are written by BODY_NOTE."
      />
      <Flash saved={one(query.saved)} />
      <form className="filters" method="get">
        <label>
          Body word contains
          <input name="word" defaultValue={word} />
        </label>
        <button className="btn" type="submit">Filter</button>
      </form>
      <NoteTable notes={notes} base="/ledger" showPerson={seesAllNotes(user)} />
    </div>
  );
}
