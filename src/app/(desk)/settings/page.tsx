import { Flash, PageIntro } from "@/components/bits";
import { one } from "@/lib/format";
import { noteEnabled } from "@/lib/settings";
import { savePreferences } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Preferences" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const enabled = await noteEnabled();
  return (
    <div>
      <PageIntro
        kicker="Preferences"
        title="Notices for a new share line."
        lede={
          enabled
            ? "noteEnabled is on. When the worker runs, a whole-word pain note can receive the share line."
            : "noteEnabled is off. When the worker runs, the job records a skip and does not write the share line."
        }
      />
      <Flash saved={one(query.saved)} />
      <form className="fields" action={savePreferences}>
        <label className="check">
          <input type="checkbox" name="notifyOnNote" defaultChecked={user.notifyOnNote} />
          <span>Store an in-app notice when a share line is newly filed</span>
        </label>
        <button className="btn" type="submit">Save preferences</button>
      </form>
    </div>
  );
}
