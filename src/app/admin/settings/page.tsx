import { Flash, PageIntro } from "@/components/bits";
import { one } from "@/lib/format";
import { getSetting, noteEnabled } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const [enabled, companyName, supportEmail, ledgerName] = await Promise.all([
    noteEnabled(),
    getSetting("companyName", "Body Sit"),
    getSetting("supportEmail", "desk@bodysit.test"),
    getSetting("ledgerName", "Linen ledger"),
  ]);
  return (
    <div>
      <PageIntro
        kicker="Settings"
        title="noteEnabled gates BODY_NOTE."
        lede="Off: the job records a skip and does not write the minutes or the body word. On: a whole-word pain note also receives the share line."
      />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form className="fields" action={saveSettings}>
        <label>
          Company name
          <input name="companyName" defaultValue={companyName} maxLength={80} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={supportEmail} />
        </label>
        <label>
          Ledger name
          <input name="ledgerName" defaultValue={ledgerName} maxLength={80} />
        </label>
        <label className="check">
          <input type="checkbox" name="noteEnabled" defaultChecked={enabled} />
          <span>noteEnabled. When this is off, BODY_NOTE records a skip and does not write the filing.</span>
        </label>
        <button className="btn" type="submit">Save settings</button>
      </form>
    </div>
  );
}
