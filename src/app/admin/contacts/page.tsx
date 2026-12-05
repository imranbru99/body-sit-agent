import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <PageIntro kicker="Messages" title="Stored contact notes." lede="The public form saves a row. It does not send email." />
      <div className="stack">
        {messages.map((message) => (
          <article className="sheet" key={message.id}>
            <p className="kicker">{formatStamp(message.createdAt)} · {message.email}</p>
            <h2><Link href={`/admin/contacts/${message.id}`}>{message.subject}</Link></h2>
            <p>{message.name}</p>
          </article>
        ))}
        {messages.length === 0 ? <p>No messages yet.</p> : null}
      </div>
    </div>
  );
}
