import Link from "next/link";
import { LogIn } from "lucide-react";
import { PageHeader, Panel } from "@/components/ui";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-lg">
      <PageHeader eyebrow="Access" title="Log in" description="Sign in to your InsightAI workspace." />
      <Panel>
        <input className="w-full rounded border border-steel p-3 text-sm" placeholder="Email" />
        <input className="mt-3 w-full rounded border border-steel p-3 text-sm" placeholder="Password" type="password" />
        <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded bg-ink px-4 py-3 text-sm font-semibold text-white">
          <LogIn size={17} />
          Log in
        </button>
        <Link href="/register" className="mt-4 block text-center text-sm text-mint">Create an account</Link>
      </Panel>
    </div>
  );
}

