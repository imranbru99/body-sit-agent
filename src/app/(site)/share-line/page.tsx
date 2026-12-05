import { PageIntro } from "@/components/bits";
import { SHARE_LINE } from "@/lib/filing";

export const metadata = {
  title: "Share line",
  description: "The share line is filed only when a Body Sit note contains the whole word pain.",
};

export default function ShareLinePage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Share line"
        title="One sentence, and only for the whole word pain."
        lede={SHARE_LINE}
      />
      <div className="prose">
        <p>
          BODY_NOTE always files the minutes and the body word when noteEnabled is on. It adds the share line only when
          the note contains pain as a whole word. The match ignores case. Pain and PAIN count. The letters have to stand
          alone.
        </p>
        <p>
          tight after the desk has no pain word, so the share line stays empty. pain on the stair contains the whole
          word, so the share line is present. painful after the desk does not match, because painful is a different
          word. painless does not match either.
        </p>
        <p>
          The share line asks you to share the note. It does not name a condition, a medicine, a stretch, or a next
          step. Body Sit does not suggest treatment. A clinician makes any medical judgment.
        </p>
        <p>
          When noteEnabled is off, BODY_NOTE records a skip. It does not write the minutes, the body word, or the share
          line, and it does not clear a line that was already filed.
        </p>
      </div>
    </div>
  );
}
