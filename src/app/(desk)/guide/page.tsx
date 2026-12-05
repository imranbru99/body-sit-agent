import { PageIntro } from "@/components/bits";
import { SHARE_LINE } from "@/lib/filing";
import { noteEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Guide" };

export default async function GuidePage() {
  const user = await requireUser();
  const enabled = await noteEnabled();
  return (
    <div>
      <PageIntro
        kicker="Guide"
        title={`Hello, ${user.name}.`}
        lede="A note is minutes, a body word you type, and a short sentence of your own."
      />
      <div className="prose">
        <p>
          Save the note and BODY_NOTE files a line such as 8 minutes, shoulder. If the note contains the whole word
          pain, the share line {SHARE_LINE} is added. tight after the desk has no share line. pain on the stair does.
        </p>
        <p>
          {enabled
            ? "noteEnabled is on. A save files the lines immediately."
            : "noteEnabled is off. A save records a skipped job and leaves stored lines unchanged."}
        </p>
        <p>
          Preferences control an in-app notice when a share line is newly filed. No email is sent. Body Sit does not
          suggest treatment.
        </p>
      </div>
    </div>
  );
}
