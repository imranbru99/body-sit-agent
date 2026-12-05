import { PageIntro } from "@/components/bits";
import { SHARE_LINE } from "@/lib/filing";

export const metadata = {
  title: "FAQ",
  description: "Answers about minutes, body words, the whole word pain, and the noteEnabled flag.",
};

const ITEMS = [
  ["Does Body Sit count how many times I sat?", "No. Each note stores minutes and a body word you type. A sitting counter is a different product."],
  ["Where does the body word come from?", "You type it. There is no menu of regions."],
  ["What does BODY_NOTE file?", "The minutes and the body word, written as one line, such as 8 minutes, shoulder."],
  ["When is the share line present?", `Only when the note contains the whole word pain. The sentence is ${SHARE_LINE}`],
  ["Does painful count?", "No. The match is the whole word. painful and painless do not file the share line."],
  ["Does the share line suggest treatment?", "No. It does not name a stretch, a medicine, or a plan. A clinician makes any medical judgment."],
  ["What if noteEnabled is off?", "BODY_NOTE still runs, then records a skip. It does not write the filing or the share line, and it does not erase a line already stored."],
  ["Can staff delete a user or change a role?", "No. Those server actions refuse a staff session, even if a form is submitted."],
  ["Is a message emailed?", "No. Contact messages are stored for the office. This install does not send email."],
  ["Is there a checkout?", "No. Plan labels are descriptions. Nothing is charged from this site."],
];

export default function FaqPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro kicker="FAQ" title="Short answers from the desk." lede="The rule is small on purpose." />
      <div className="stack">
        {ITEMS.map(([question, answer]) => (
          <article className="sheet" key={question}>
            <h2>{question}</h2>
            <p>{answer}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
