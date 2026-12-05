import { PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({
    where: actor.role === "ADMIN" ? undefined : { name: "USER" },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <PageIntro kicker="People" title="Create an account." lede="A staff session can open a member account only." />
      <UserForm roles={roles} actorRole={actor.role} />
    </div>
  );
}
