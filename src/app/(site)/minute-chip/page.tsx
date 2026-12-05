import { MinuteChip, PageIntro } from "@/components/bits";

export const metadata = {
  title: "Minute chip",
  description: "The olive minute chip shows the minutes stored on a Body Sit note.",
};

export default function MinuteChipPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Minute chip"
        title="Olive, round, and only the minutes."
        lede="The chip is the number you entered. It is not a count of how many times you sat."
      />
      <div className="chip-board">
        <article className="chip-card">
          <MinuteChip minutes={8} />
          <p>Eight minutes, as on the shoulder example.</p>
        </article>
        <article className="chip-card">
          <MinuteChip minutes={6} />
          <p>Six minutes, as on the knee example.</p>
        </article>
        <article className="chip-card">
          <MinuteChip minutes={1} />
          <p>One minute uses the singular word in the filing.</p>
        </article>
      </div>
      <div className="prose" style={{ marginTop: "1.2rem" }}>
        <p>
          On a light page the chip is olive on linen. In the dark theme the chip stays olive and the ground goes to a
          deep linen brown. The toggle in the header switches the theme and remembers it in this browser.
        </p>
        <p>
          The filing line repeats the chip in words: 8 minutes, shoulder. That line is written by BODY_NOTE, not typed
          by hand.
        </p>
      </div>
    </div>
  );
}
