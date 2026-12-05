import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "Features",
  description: "Ledger, olive minute chips, BODY_NOTE, the noteEnabled flag, CSV, and an office for Body Sit.",
};

const FEATURES = [
  ["Typed body word", "The person types the word. There is no region menu and no sitting counter."],
  ["Olive minute chip", "Minutes render as a chip on linen, in light and in dark."],
  ["BODY_NOTE", "The job files the minutes and the body word. A whole-word pain match also files the share line."],
  ["noteEnabled", "Off means the job status is skipped and stored lines stay put. On means the job writes."],
  ["Plain and share views", "Plain notes have a filing and no share line. The share view lists notes that carry the sentence."],
  ["CSV", "Download your rows, or, with permission, every row on the install."],
  ["Roles", "Admin, staff, and member. Staff cannot edit roles or delete users. The server actions refuse those requests."],
  ["Journal", "Published posts explain the chip, the whole word, and why the share line is not a plan."],
];

export default function FeaturesPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Features"
        title="A ledger, a chip, and one job."
        lede="Everything on the desk serves the minutes, the body word, and the share line rule."
      />
      <div className="grid-2">
        {FEATURES.map(([title, body]) => (
          <article className="sheet" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
