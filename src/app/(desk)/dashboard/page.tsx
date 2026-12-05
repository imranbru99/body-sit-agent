import Link from "next/link";
import { MinuteChip, PageIntro, ShareLine } from "@/components/bits";
import { visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { displayDay } from "@/lib/format";
import { SHARE_LINE } from "@/lib/filing";
import { noteEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const where = visibleNotes(user);
  const [notes, enabled] = await Promise.all([
    prisma.bodyNote.findMany({ where, orderBy: [{ satOn: "desc" }, { createdAt: "desc" }] }),
    noteEnabled(),
  ]);
  const recent = notes.slice(0, 6);
  const minutes = notes.reduce((sum, note) => sum + note.minutes, 0);
  const shared = notes.filter((note) => note.shareLine === SHARE_LINE).length;
  const plain = notes.filter((note) => note.filing && !note.shareLine).length;
  return (
    <div>
      <PageIntro
        kicker={user.name}
        title="Your linen ledger"
        lede={
          enabled
            ? "noteEnabled is on. BODY_NOTE can file minutes and a body word."
            : "noteEnabled is off. BODY_NOTE records a skip and leaves stored lines unchanged."
        }
      />
      <div className="stats">
        <article className="stat"><b>{notes.length}</b> Notes in view</article>
        <article className="stat"><b>{minutes}</b> Minutes in view</article>
        <article className="stat"><b>{shared}</b> Share lines</article>
        <article className="stat"><b>{plain}</b> Plain filings</article>
      </div>
      <p>
        <Link className="btn" href="/ledger/new">Write a note</Link>
      </p>
      <div className="stack">
        {recent.map((note) => (
          <article className="sheet" key={note.id}>
            <p className="kicker">{displayDay(note.satOn)}</p>
            <p><MinuteChip minutes={note.minutes} /> {note.bodyWord}</p>
            <p>{note.note}</p>
            <p>{note.filing || "Waiting for BODY_NOTE"}</p>
            <p><ShareLine line={note.shareLine} /></p>
            <Link href={`/ledger/${note.id}`}>Open</Link>
          </article>
        ))}
        {recent.length === 0 ? <p>No notes yet. The first one can be a few minutes and a word you type.</p> : null}
      </div>
    </div>
  );
}
