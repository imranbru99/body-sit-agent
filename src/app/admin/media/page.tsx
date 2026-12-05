import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media register" };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <div>
      <PageIntro kicker="Media" title="A register of named marks." lede="Rows name a path and a type. This page does not upload a file." />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {assets.map((asset) => (
        <form className="fields sheet" key={asset.id} action={saveMedia} style={{ marginBottom: "1rem" }}>
          <input type="hidden" name="id" value={asset.id} />
          <label>Name <input name="name" defaultValue={asset.name} required /></label>
          <label>Path <input name="path" defaultValue={asset.path} required /></label>
          <label>Type <input name="mime" defaultValue={asset.mime} /></label>
          <label>Note <textarea name="note" defaultValue={asset.note} /></label>
          <button className="btn" type="submit">Save mark</button>
        </form>
      ))}
      {assets.map((asset) => (
        <form key={`${asset.id}-delete`} action={deleteMedia}>
          <input type="hidden" name="id" value={asset.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>Confirm removal of {asset.name}</span>
          </label>
          <button className="btn btn-ghost" type="submit">Remove</button>
        </form>
      ))}
      <h2>New mark</h2>
      <form className="fields" action={saveMedia}>
        <label>Name <input name="name" required /></label>
        <label>Path <input name="path" required /></label>
        <label>Type <input name="mime" defaultValue="text/plain" /></label>
        <label>Note <textarea name="note" /></label>
        <button className="btn" type="submit">Add mark</button>
      </form>
    </div>
  );
}
