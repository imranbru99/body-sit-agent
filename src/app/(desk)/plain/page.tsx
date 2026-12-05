import { PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Plain notes" };

export default async function PlainPage() {
  const user = await requireUser();
  const notes = await prisma.bodyNote.findMany({
    where: visibleNotes(user, { filing: { not: "" }, shareLine: "" }),
    include: { user: { select: { name: true, email: true } } },
    orderBy: { satOn: "desc" },
  });
  return (
    <div>
      <PageIntro
        kicker="Plain notes"
        title="Filed minutes, and no share line."
        lede="These notes have a filing. The note did not contain the whole word pain, so the share line is empty."
      />
      <NoteTable notes={notes} base="/ledger" showPerson={seesAllNotes(user)} />
    </div>
  );
}
