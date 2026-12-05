import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";

export const metadata = { title: "Sign in", description: "Sign in to the Body Sit ledger." };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const query = await searchParams;
  const next = one(query.next) || "/dashboard";
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro kicker="Sign in" title="Open your ledger." lede="Use the email and password for this install." />
      <LoginForm next={next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard"} />
      <p>
        New here? <Link href="/register">Open a ledger</Link>
      </p>
    </div>
  );
}
