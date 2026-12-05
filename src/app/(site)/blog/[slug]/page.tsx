import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/bits";
import { prisma } from "@/lib/db";
import { displayDay } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <p className="kicker">{displayDay(post.publishedAt.toISOString().slice(0, 10))} · {post.authorName}</p>
      <h1>{post.title}</h1>
      <p className="lede">{post.excerpt}</p>
      <Prose text={post.content} />
      <p>
        <Link href="/blog">All journal posts</Link>
      </p>
    </div>
  );
}
