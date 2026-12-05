import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = {
  title: "Plans",
  description: "Body Sit plan labels. There is no checkout on this install.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Plans"
        title="Labels for the desk. No card is charged here."
        lede="These prices are office labels. This install does not take payment, and it does not send you to a checkout."
      />
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="sheet" key={plan.id} style={plan.highlighted ? { borderColor: "var(--olive)" } : undefined}>
            <p className="kicker">{plan.period}</p>
            <h2>{plan.name}</h2>
            <p className="quote">{plan.price}</p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p>
        <Link className="btn" href="/contact">
          Write the desk
        </Link>
      </p>
    </div>
  );
}
