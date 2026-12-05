import { PageIntro, Flash } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { one } from "@/lib/format";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const metadata = {
  title: "Contact",
  description: "Leave a message for the Body Sit desk. Messages are stored. They are not emailed.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const query = await searchParams;
  const [user, brand] = await Promise.all([getSessionUser(), publicBrand()]);
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Contact"
        title="Write the desk."
        lede={`Messages are stored for ${brand.supportEmail}. This form does not send email.`}
      />
      <Flash saved={one(query.saved)} />
      <ContactForm name={user?.name || ""} email={user?.email || ""} />
      <p className="muted">Software contact: Imran Ahmed, me@imrandev.bd.</p>
    </div>
  );
}
