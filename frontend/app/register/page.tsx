import Link from "next/link";
import { UserPlus } from "lucide-react";
import { PageHeader, Panel } from "@/components/ui";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-lg">
      <PageHeader eyebrow="Access" title="Create account" description="Start an InsightAI workspace for your data team." />
      <Panel>
        <input className="w-full rounded border border-steel p-3 text-sm" placeholder="Name" />
        <input className="mt-3 w-full rounded border border-steel p-3 text-sm" placeholder="Email" />
        <input className="mt-3 w-full rounded border border-steel p-3 text-sm" placeholder="Password" type="password" />
        <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded bg-ink px-4 py-3 text-sm font-semibold text-white">
          <UserPlus size={17} />
          Create account
        </button>
        <Link href="/login" className="mt-4 block text-center text-sm text-mint">Already have an account?</Link>
      </Panel>
    </div>
  );
}

