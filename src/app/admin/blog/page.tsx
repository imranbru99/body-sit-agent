import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Journal office" };

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div>
      <PageIntro kicker="Journal" title="Posts on the public site." lede="Unpublished drafts stay off the journal index." />
      <Flash saved={one(query.saved)} />
      <p><Link className="btn" href="/admin/blog/new">New post</Link></p>
      <div className="stack">
        {posts.map((post) => (
          <article className="sheet" key={post.id}>
            <h2><Link href={`/admin/blog/${post.id}`}>{post.title}</Link></h2>
            <p className="muted">{post.published ? "Published" : "Draft"} · {post.slug}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
