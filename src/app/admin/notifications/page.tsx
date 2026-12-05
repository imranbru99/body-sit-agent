import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office notices" };

export default async function AdminNotificationsPage() {
  await requirePermission("notifications.read");
  const rows = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true, email: true } } },
    take: 80,
  });
  return (
    <div>
      <PageIntro kicker="Notices" title="Share-line notices across accounts." lede="A notice is created only when a share line is newly filed." />
      <div className="stack">
        {rows.map((row) => (
          <article className="sheet" key={row.id}>
            <p className="kicker">{formatStamp(row.createdAt)} · {row.user.email} · {row.read ? "Read" : "New"}</p>
            <h2>{row.title}</h2>
            <p>{row.body}</p>
          </article>
        ))}
        {rows.length === 0 ? <p>No notices yet.</p> : null}
      </div>
    </div>
  );
}
