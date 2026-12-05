import Link from "next/link";
import { MinuteChip, PageIntro } from "@/components/bits";
import { visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { displayDay, recentKeys } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Week" };

export default async function WeekPage() {
  const user = await requireUser();
  const keys = recentKeys(7);
  const notes = await prisma.bodyNote.findMany({
    where: visibleNotes(user, { satOn: { in: keys } }),
    orderBy: [{ satOn: "desc" }, { createdAt: "asc" }],
  });
  return (
    <div>
      <PageIntro
        kicker="Week"
        title="The last seven days."
        lede="Days with no note stay on the list so a quiet day is visible."
      />
      <div className="stack">
        {keys.map((key) => {
          const dayNotes = notes.filter((note) => note.satOn === key);
          const minutes = dayNotes.reduce((sum, note) => sum + note.minutes, 0);
          return (
            <article className="sheet" key={key}>
              <h2>{displayDay(key)}</h2>
              <p>{dayNotes.length ? <MinuteChip minutes={minutes} /> : <span className="muted">No notes</span>}</p>
              <ul>
                {dayNotes.map((note) => (
                  <li key={note.id}>
                    <Link href={`/ledger/${note.id}`}>{note.minutes} minutes, {note.bodyWord}</Link>
                    {note.shareLine ? " · share line" : ""}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
