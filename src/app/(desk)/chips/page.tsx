import Link from "next/link";
import { BodyWord, MinuteChip, PageIntro } from "@/components/bits";
import { visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { displayDay } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Minute chips" };

export default async function ChipsPage() {
  const user = await requireUser();
  const notes = await prisma.bodyNote.findMany({
    where: visibleNotes(user),
    orderBy: [{ satOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <div>
      <PageIntro
        kicker="Chips"
        title="Every olive chip in this view."
        lede="The chip is the minutes. The word beside it is the body word you typed."
      />
      <div className="chip-board">
        {notes.map((note) => (
          <Link className="chip-card" key={note.id} href={`/ledger/${note.id}`}>
            <MinuteChip minutes={note.minutes} />
            <p><BodyWord word={note.bodyWord} /></p>
            <p className="muted">{displayDay(note.satOn)}</p>
          </Link>
        ))}
      </div>
      {notes.length === 0 ? <p>No chips yet.</p> : null}
    </div>
  );
}
