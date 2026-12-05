import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Plans office" };

export default async function PricingAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <PageIntro kicker="Plans" title="Labels only." lede="Nothing on this page charges a card." />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {plans.map((plan) => (
        <form className="fields sheet" key={plan.id} action={savePlan} style={{ marginBottom: "1rem" }}>
          <input type="hidden" name="id" value={plan.id} />
          <label>Name <input name="name" defaultValue={plan.name} required /></label>
          <label>Price <input name="price" defaultValue={plan.price} /></label>
          <label>Period <input name="period" defaultValue={plan.period} /></label>
          <label>Description <textarea name="description" defaultValue={plan.description} required /></label>
          <label>Features, one per line <textarea name="features" defaultValue={plan.features} /></label>
          <label>Sort <input name="sortOrder" type="number" defaultValue={plan.sortOrder} /></label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            <span>Highlighted</span>
          </label>
          <button className="btn" type="submit">Save plan</button>
        </form>
      ))}
      {plans.map((plan) => (
        <form key={`${plan.id}-delete`} action={deletePlan}>
          <input type="hidden" name="id" value={plan.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>Confirm removal of {plan.name}</span>
          </label>
          <button className="btn btn-ghost" type="submit">Remove</button>
        </form>
      ))}
      <h2>New plan</h2>
      <form className="fields" action={savePlan}>
        <label>Name <input name="name" required /></label>
        <label>Price <input name="price" /></label>
        <label>Period <input name="period" defaultValue="month" /></label>
        <label>Description <textarea name="description" required /></label>
        <label>Features <textarea name="features" /></label>
        <label>Sort <input name="sortOrder" type="number" defaultValue={plans.length + 1} /></label>
        <label className="check">
          <input type="checkbox" name="highlighted" />
          <span>Highlighted</span>
        </label>
        <button className="btn" type="submit">Add plan</button>
      </form>
    </div>
  );
}
