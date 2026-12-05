import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const person = await prisma.user.findUnique({ where: { id }, include: { role: true, _count: { select: { notes: true } } } });
  if (!person) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div>
      <PageIntro kicker={person.role.name} title={person.name} lede={`${person.email} · ${person._count.notes} notes`} />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <UserForm
        actorRole={actor.role}
        roles={actor.role === "ADMIN" ? roles : roles.filter((role) => role.id === person.roleId)}
        user={{
          id: person.id,
          name: person.name,
          email: person.email,
          phone: person.phone,
          address: person.address,
          roleId: person.roleId,
          active: person.active,
          notifyOnNote: person.notifyOnNote,
          roleName: person.role.name,
        }}
      />
      {actor.role === "ADMIN" ? (
        <form action={deleteUser}>
          <input type="hidden" name="id" value={person.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>Confirm deletion of this account and its notes</span>
          </label>
          <button className="btn btn-ghost" type="submit">Delete account</button>
        </form>
      ) : (
        <p>Staff cannot delete users.</p>
      )}
    </div>
  );
}
