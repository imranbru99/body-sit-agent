import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({
    where: { id },
    include: { createdBy: { select: { name: true, email: true } } },
  });
  if (!job) notFound();
  return (
    <div>
      <PageIntro kicker={job.type} title={job.status} lede={job.createdBy ? `Queued by ${job.createdBy.name}` : "Queued by the install."} />
      <Flash saved={one(query.saved)} />
      <article className="sheet">
        <p>Created {formatStamp(job.createdAt)}</p>
        <p>Run at {formatStamp(job.runAt)}</p>
        <p>Attempts {job.attempts}</p>
        <p>Payload {job.payload}</p>
        <p>Result {job.result || "None yet"}</p>
        {job.lastError ? <p>Error {job.lastError}</p> : null}
      </article>
    </div>
  );
}
