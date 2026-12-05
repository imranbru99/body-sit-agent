import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { displayDay } from "@/lib/format";

export const metadata = {
  title: "Journal",
  description: "Notes from the Body Sit desk about minutes, body words, and the share line.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Journal"
        title="How the ledger is meant to be read."
        lede="These posts explain the minute chip, the whole word pain, and what the share line refuses to do."
      />
      <div className="stack">
        {posts.map((post) => (
          <article className="sheet" key={post.id}>
            <p className="kicker">{displayDay(post.publishedAt.toISOString().slice(0, 10))} · {post.authorName}</p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
