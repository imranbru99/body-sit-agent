import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const office = can(user, "export.notes") || can(user, "notes.read.all");
  return (
    <div>
      <PageIntro
        kicker="CSV"
        title="Download the rows you can see."
        lede="Columns are person, email, sat_on, minutes, body_word, note, filing, and share_line."
      />
      <p>
        <a className="btn" href="/api/notes/export">Download my notes</a>
      </p>
      {office ? (
        <p>
          <a className="btn btn-ghost" href="/api/notes/export?scope=all">Download every note</a>
        </p>
      ) : null}
    </div>
  );
}
