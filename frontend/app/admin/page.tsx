import { KeyRound, ShieldCheck, Users } from "lucide-react";
import { PageHeader, Panel } from "@/components/ui";

export default function AdminPage() {
  return (
    <div>
      <PageHeader eyebrow="Enterprise controls" title="Admin console" description="Manage workspaces, roles, audit logs, API limits, and multi-tenant governance." />
      <div className="grid gap-5 md:grid-cols-3">
        {[
          [Users, "Team workspaces", "Invite analysts, executives, and admins."],
          [ShieldCheck, "Role-based access", "Scope datasets, dashboards, and shared links."],
          [KeyRound, "Audit and limits", "Track activity and enforce API rate limits."]
        ].map(([Icon, title, body]) => {
          const TypedIcon = Icon as typeof Users;
          return (
            <Panel key={title as string}>
              <TypedIcon className="text-berry" />
              <h2 className="mt-4 text-lg font-semibold text-ink">{title as string}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body as string}</p>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}

