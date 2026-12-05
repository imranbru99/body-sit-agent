import { PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { SHARE_LINE } from "@/lib/filing";
import { requireUser } from "@/server/session";

export const metadata = { title: "Share lines" };

export default async function SharePage() {
  const user = await requireUser();
  const notes = await prisma.bodyNote.findMany({
    where: visibleNotes(user, { shareLine: SHARE_LINE }),
    include: { user: { select: { name: true, email: true } } },
    orderBy: { satOn: "desc" },
  });
  return (
    <div>
      <PageIntro
        kicker="Share lines"
        title="Notes that contain the whole word pain."
        lede="The share line is present on these rows. Body Sit does not suggest treatment."
      />
      <NoteTable notes={notes} base="/ledger" showPerson={seesAllNotes(user)} />
    </div>
  );
}
