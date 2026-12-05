import { PageIntro } from "@/components/bits";
import { visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Body words" };

export default async function WordsPage() {
  const user = await requireUser();
  const notes = await prisma.bodyNote.findMany({ where: visibleNotes(user), orderBy: { satOn: "asc" } });
  const groups = new Map<string, { label: string; count: number; minutes: number }>();
  for (const note of notes) {
    const key = note.bodyWord.toLowerCase();
    const current = groups.get(key) || { label: note.bodyWord, count: 0, minutes: 0 };
    current.count += 1;
    current.minutes += note.minutes;
    groups.set(key, current);
  }
  const rows = [...groups.values()].sort((a, b) => b.minutes - a.minutes || a.label.localeCompare(b.label));
  return (
    <div>
      <PageIntro
        kicker="Words"
        title="Body words you have typed."
        lede="Words are grouped by spelling, ignoring case. The first spelling you saved is the label."
      />
      {rows.length === 0 ? <p>No body words yet.</p> : null}
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Body word</th>
              <th>Notes</th>
              <th>Minutes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <td>{row.label}</td>
                <td>{row.count}</td>
                <td>{row.minutes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
