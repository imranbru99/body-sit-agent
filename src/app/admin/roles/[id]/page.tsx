import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const held = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <div>
      <PageIntro kicker="Role" title={role.name} lede={role.description} />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {actor.role === "ADMIN" ? (
        <form className="fields" action={saveRole}>
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          {permissions.map((permission) => (
            <label className="check" key={permission.id}>
              <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={held.has(permission.id)} />
              <span>{permission.name} · {permission.key}</span>
            </label>
          ))}
          <button className="btn" type="submit">Save role</button>
        </form>
      ) : (
        <ul>
          {permissions.filter((permission) => held.has(permission.id)).map((permission) => (
            <li key={permission.id}>{permission.name}</li>
          ))}
          <p>Staff cannot edit roles. The server action refuses a staff save.</p>
        </ul>
      )}
    </div>
  );
}
