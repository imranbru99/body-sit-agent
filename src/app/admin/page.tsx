import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { SHARE_LINE } from "@/lib/filing";
import { noteEnabled } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Office" };

export default async function AdminHome() {
  const user = await requireDesk();
  const [people, notes, pending, shared, enabled] = await Promise.all([
    prisma.user.count(),
    prisma.bodyNote.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.bodyNote.count({ where: { shareLine: SHARE_LINE } }),
    noteEnabled(),
  ]);
  return (
    <div>
      <PageIntro
        kicker="Office"
        title={`Good day, ${user.name}.`}
        lede={enabled ? "noteEnabled is on. BODY_NOTE will file minutes and body words." : "noteEnabled is off. Due jobs will be skipped."}
      />
      <div className="stats">
        <article className="stat"><b>{people}</b> People</article>
        <article className="stat"><b>{notes}</b> Notes</article>
        <article className="stat"><b>{shared}</b> Share lines</article>
        <article className="stat"><b>{pending}</b> Pending jobs</article>
      </div>
      <div className="actions">
        <Link className="btn" href="/admin/notes">Notes</Link>
        <Link className="btn btn-ghost" href="/admin/jobs">Jobs</Link>
        <Link className="btn btn-ghost" href="/admin/settings">noteEnabled</Link>
      </div>
    </div>
  );
}
