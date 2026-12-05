import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <PageIntro kicker="Quotes" title="Lines on the home page." lede="Quotes describe the ledger. They do not describe treatment." />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {quotes.map((quote) => (
        <form className="fields sheet" key={quote.id} action={saveTestimonial} style={{ marginBottom: "1rem" }}>
          <input type="hidden" name="id" value={quote.id} />
          <label>Name <input name="name" defaultValue={quote.name} required /></label>
          <label>Role <input name="role" defaultValue={quote.role} /></label>
          <label>Quote <textarea name="quote" defaultValue={quote.quote} required /></label>
          <label>Sort <input name="sortOrder" type="number" defaultValue={quote.sortOrder} /></label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={quote.published} />
            <span>Published</span>
          </label>
          <button className="btn" type="submit">Save quote</button>
        </form>
      ))}
      {quotes.map((quote) => (
        <form key={`${quote.id}-delete`} action={deleteTestimonial}>
          <input type="hidden" name="id" value={quote.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>Confirm removal of {quote.name}</span>
          </label>
          <button className="btn btn-ghost" type="submit">Remove</button>
        </form>
      ))}
      <h2>New quote</h2>
      <form className="fields" action={saveTestimonial}>
        <label>Name <input name="name" required /></label>
        <label>Role <input name="role" /></label>
        <label>Quote <textarea name="quote" required /></label>
        <label>Sort <input name="sortOrder" type="number" defaultValue={quotes.length + 1} /></label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          <span>Published</span>
        </label>
        <button className="btn" type="submit">Add quote</button>
      </form>
    </div>
  );
}
