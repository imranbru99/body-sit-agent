import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "Body word",
  description: "The body word on a Body Sit note is typed by the person, not chosen from a fixed list.",
};

export default function BodyWordPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Body word"
        title="You type the word. The ledger keeps it."
        lede="A body word is the short name you give the place you noticed. Body Sit does not supply a menu."
      />
      <div className="prose">
        <p>
          Shoulder, knee, wrist, lower back, and jaw are all valid if you type them. Letters, spaces, apostrophes, and
          hyphens are accepted. Numbers are not. The word can be two to thirty-two characters.
        </p>
        <p>
          BODY_NOTE files the minutes and that word together. An eight-minute note with the word shoulder becomes the
          filing 8 minutes, shoulder. A six-minute note with the word knee becomes 6 minutes, knee.
        </p>
        <p>
          The body word is not a diagnosis. Two people can type the same word and mean different things. The ledger
          stores the spelling and leaves the meaning with the person who wrote it.
        </p>
      </div>
    </div>
  );
}
