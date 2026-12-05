import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { SHARE_LINE } from "@/lib/filing";

export const metadata = {
  title: "How it works",
  description: "How Body Sit files minutes and a body word, and when the share line appears.",
};

export default function HowPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="How it works"
        title="Write the note. Let BODY_NOTE file the line."
        lede="Saving a note queues BODY_NOTE. The worker files the minutes and the body word when noteEnabled is on."
      />
      <div className="grid-3">
        <article className="sheet">
          <h2>1. Minutes</h2>
          <p>Enter a whole number from 1 to 240. The olive chip shows that number. Eight minutes stays eight minutes.</p>
        </article>
        <article className="sheet">
          <h2>2. Body word</h2>
          <p>Type the word yourself. Shoulder and knee are examples, not a catalog. The filing keeps the spelling you saved.</p>
        </article>
        <article className="sheet">
          <h2>3. The note</h2>
          <p>
            Write what you want remembered. If the whole word pain is in that note, the share line is {SHARE_LINE} Other
            words, including painful, leave the share line empty.
          </p>
        </article>
      </div>
      <p style={{ marginTop: "1.2rem" }}>
        <Link href="/body-word">The body word</Link> · <Link href="/minute-chip">The minute chip</Link> ·{" "}
        <Link href="/share-line">The share line</Link>
      </p>
    </div>
  );
}
