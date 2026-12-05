import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp, one } from "@/lib/format";
import { can } from "@/lib/permissions";
import { enqueueNoteJob, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; skipped?: string; failed?: string }>;
}) {
  const actor = await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, people] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: { select: { name: true } } } }),
    prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } }),
  ]);
  return (
    <div>
      <PageIntro
        kicker="Jobs"
        title="BODY_NOTE queue."
        lede="This button runs the same worker as npm run jobs. A skip means noteEnabled was off and the minutes were not filed."
      />
      <Flash
        saved={one(query.saved)}
        error={one(query.error)}
        processed={one(query.processed)}
        completed={one(query.completed)}
        skipped={one(query.skipped)}
        failed={one(query.failed)}
      />
      {can(actor, "jobs.process") ? (
        <>
          <form action={processJobs}>
            <button className="btn" type="submit">Run due jobs</button>
          </form>
          <form className="fields" action={enqueueNoteJob} style={{ marginTop: "1rem" }}>
            <label>
              Person
              <select name="userId" defaultValue="">
                <option value="">Choose a person for every note</option>
                {people.map((person) => (
                  <option key={person.id} value={person.id}>{person.name} ({person.email})</option>
                ))}
              </select>
            </label>
            <label>
              Or one note id
              <input name="noteId" placeholder="Leave blank to use the person" />
            </label>
            <button className="btn btn-ghost" type="submit">Enqueue BODY_NOTE</button>
          </form>
        </>
      ) : null}
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{formatStamp(job.createdAt)}</Link></td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
