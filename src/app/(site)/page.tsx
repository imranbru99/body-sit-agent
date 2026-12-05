import Link from "next/link";
import { BodyWord, MinuteChip, ShareLine } from "@/components/bits";
import { prisma } from "@/lib/db";
import { SHARE_LINE } from "@/lib/filing";

export default async function HomePage() {
  const quotes = await prisma.testimonial.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">Minutes, then a word you type</p>
          <h1>A linen ledger for how long you sat, and the body word you choose.</h1>
          <p className="lede">
            Body Sit stores minutes and a body word. The word is typed, not picked from a menu. BODY_NOTE files both.
            If the note contains the whole word pain, it also files {SHARE_LINE} It does not suggest treatment.
          </p>
          <div className="actions">
            <Link className="btn" href="/register">
              Open a ledger
            </Link>
            <Link className="btn btn-ghost" href="/how-it-works">
              How a note is filed
            </Link>
          </div>
        </div>
        <div className="sample-stack">
          <article className="sheet">
            <p className="kicker">Example · 3 December 2026</p>
            <p><MinuteChip minutes={8} /> <BodyWord word="shoulder" /></p>
            <p>tight after the desk</p>
            <p>Filing: 8 minutes, shoulder</p>
            <p><ShareLine line="" /></p>
          </article>
          <article className="sheet">
            <p className="kicker">Example · 4 December 2026</p>
            <p><MinuteChip minutes={6} /> <BodyWord word="knee" /></p>
            <p>pain on the stair</p>
            <p>Filing: 6 minutes, knee</p>
            <p><ShareLine line={SHARE_LINE} /></p>
          </article>
        </div>
      </section>
      <section>
        <h2>What a note holds</h2>
        <div className="grid-3">
          <article className="sheet">
            <h3>An olive minute chip</h3>
            <p>The chip shows the minutes you entered. Eight minutes and six minutes are different chips. Body Sit does not count sittings.</p>
          </article>
          <article className="sheet">
            <h3>A body word</h3>
            <p>You type shoulder, knee, wrist, or any other word that fits. The ledger keeps the spelling you used.</p>
          </article>
          <article className="sheet">
            <h3>A share line, sometimes</h3>
            <p>The share line appears only when the note contains the whole word pain. Painful and painless do not count.</p>
          </article>
        </div>
      </section>
      <section style={{ marginTop: "2rem" }}>
        <h2>The flag</h2>
        <p className="lede">
          noteEnabled controls BODY_NOTE. When the flag is on, the job writes the minutes and the body word. When the
          flag is off, the job status becomes skipped and the stored lines stay as they were.
        </p>
        <p>
          <Link href="/share-line">Read the share line</Link> · <Link href="/blog">Journal</Link> ·{" "}
          <Link href="/pricing">Plans</Link>
        </p>
      </section>
      {quotes.length ? (
        <section style={{ marginTop: "2rem" }}>
          <h2>From people who keep a ledger</h2>
          <div className="grid-3">
            {quotes.map((quote) => (
              <blockquote className="sheet" key={quote.id}>
                <p className="quote">{quote.quote}</p>
                <p>
                  {quote.name}
                  {quote.role ? <span className="muted"> · {quote.role}</span> : null}
                </p>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
