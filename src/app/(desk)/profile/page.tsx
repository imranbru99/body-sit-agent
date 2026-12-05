import { Flash, PageIntro } from "@/components/bits";
import { PasswordForm, ProfileForm } from "@/components/forms";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div>
      <PageIntro kicker="Profile" title={user.name} lede={`${user.email} · ${user.role}`} />
      <Flash saved={one(query.saved)} />
      <h2>Details</h2>
      <ProfileForm user={user} />
      <h2>Password</h2>
      <PasswordForm />
    </div>
  );
}
