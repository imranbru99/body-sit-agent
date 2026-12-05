import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "Terms",
  description: "Terms for using the Body Sit ledger on this install.",
};

export default function TermsPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Terms"
        title="Use the ledger as a record."
        lede="Body Sit files minutes and a body word. It does not suggest treatment."
      />
      <div className="prose">
        <p>
          You are responsible for the body word you type and for the note you write. The share line appears only under
          the whole-word rule. It is not advice.
        </p>
        <p>
          Staff may run notes, jobs, and messages. Staff cannot edit roles and cannot delete users. The server actions
          refuse those requests from a staff session.
        </p>
        <p>
          If a job is skipped because noteEnabled is off, the filing will not appear until a later job runs with the
          flag on. Turning the flag off does not erase history.
        </p>
        <p>
          Plan prices on the public page are labels. This install does not charge a card.
        </p>
      </div>
    </div>
  );
}
