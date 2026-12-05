import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";

export const metadata = { title: "Register", description: "Open a Body Sit ledger for minutes and a body word." };

export default function RegisterPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Register"
        title="Start with your own notes."
        lede="A new account is a member. You can file minutes and a body word. You do not receive office permissions."
      />
      <RegisterForm />
      <p>
        Already have a ledger? <Link href="/login">Sign in</Link>
      </p>
    </div>
  );
}
