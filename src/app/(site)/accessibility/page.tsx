import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "Accessibility",
  description: "Keyboard access, contrast, and the dark and light toggle on Body Sit.",
};

export default function AccessibilityPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Access"
        title="Linen, olive, and a readable chip."
        lede="The desk is built to be used with a keyboard and with either theme."
      />
      <div className="prose">
        <p>
          A skip link is the first control on every page. Forms have visible labels. Focus rings use the deep olive
          color. The minute chip includes both the number and the word minutes, so the meaning is not color alone.
        </p>
        <p>
          The header toggle switches between light and dark and stores the choice in this browser. Motion is reduced
          when the browser asks for it.
        </p>
        <p>
          If a page is hard to use, write the desk from the contact form. Include the page address and what you were
          trying to do.
        </p>
      </div>
    </div>
  );
}
