import { PageIntro } from "@/components/bits";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office CSV" };

export default async function AdminExportPage() {
  await requirePermission("export.notes");
  return (
    <div>
      <PageIntro
        kicker="CSV"
        title="Every note on the install."
        lede="Columns are person, email, sat_on, minutes, body_word, note, filing, and share_line."
      />
      <a className="btn" href="/api/notes/export?scope=all">Download CSV</a>
    </div>
  );
}
