import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp, one } from "@/lib/format";
import { markNotificationRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageIntro
        kicker="Notices"
        title="In-app lines only."
        lede="A notice is stored when a share line is newly filed and your preference is on. Nothing is emailed."
      />
      <Flash saved={one(query.saved)} />
      <div className="stack">
        {notes.map((note) => (
          <article className="sheet" key={note.id}>
            <p className="kicker">{formatStamp(note.createdAt)} · {note.read ? "Read" : "New"}</p>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            {note.read ? null : (
              <form action={markNotificationRead}>
                <input type="hidden" name="id" value={note.id} />
                <button className="btn btn-ghost" type="submit">Mark read</button>
              </form>
            )}
          </article>
        ))}
        {notes.length === 0 ? <p>No notices yet. A plain note does not create one.</p> : null}
      </div>
    </div>
  );
}
