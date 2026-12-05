import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "About",
  description: "Body Sit is a linen ledger for sitting minutes and a body word you type yourself.",
};

export default function AboutPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="About"
        title="A desk for minutes and one typed word."
        lede="Body Sit is for people who want a plain record of how long they sat and which body word they would write beside it."
      />
      <div className="prose">
        <p>
          A sitting counter tallies how many times you sat down. Body Sit does not do that. Each note stores a number of
          minutes, a body word you type, and a short note in your own words. The olive chip on the page is the minutes.
          The word beside it is yours.
        </p>
        <p>
          The office can run BODY_NOTE, which files the minutes and the body word. If the note contains the whole word
          pain, the same job also files Share this note with a clinician. That sentence is a filing rule. It is not a
          plan, a stretch, or a judgment.
        </p>
        <p>
          Hana Voss keeps the admin desk. Jules Okonkwo can run jobs, notes, and messages. Staff cannot edit roles and
          cannot delete users. Those two actions stay in the admin server actions.
        </p>
        <p>
          The ground of the site is linen. The minute chip is olive. A dark and light toggle sits in the header so the
          same ledger can be read at a bright window or at night.
        </p>
      </div>
    </div>
  );
}
