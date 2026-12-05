import { PageIntro } from "@/components/bits";
import { SHARE_LINE } from "@/lib/filing";

export const metadata = {
  title: "Disclaimer",
  description: "Body Sit does not suggest treatment. A clinician makes any medical judgment.",
};

export default function DisclaimerPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Disclaimer"
        title="A record, not a plan."
        lede="Body Sit does not suggest treatment."
      />
      <div className="prose">
        <p>
          The only clinical sentence in the product is {SHARE_LINE} It is filed when the note contains the whole word
          pain. It does not tell you what to do next.
        </p>
        <p>
          A body word is not a diagnosis. Minutes are not a score. A clinician makes any medical judgment. If you want
          a person to read the note, the share line is the reminder to share it.
        </p>
      </div>
    </div>
  );
}
