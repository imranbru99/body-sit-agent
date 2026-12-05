import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "Server error",
  description: "What to do if a Body Sit page fails while it is rendering.",
};

export default function ServerErrorPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Server error"
        title="If a page fails, the ledger is still the record."
        lede="A failed render does not change minutes, body words, or a share line that was already filed."
      />
      <div className="prose">
        <p>
          The error view offers a try-again control. If the failure repeats, sign in and check the note from the
          ledger. BODY_NOTE writes only when a job runs with noteEnabled on.
        </p>
        <p>
          This page is the explanation. It is not a crash. There is no separate /500 address.
        </p>
      </div>
      <Link className="btn" href="/">
        Home
      </Link>
    </div>
  );
}
