import { Activity, BarChart3, Database, TrendingUp } from "lucide-react";
import { Metric, PageHeader, Panel } from "@/components/ui";

export default function DashboardPage() {
  return (
    <div>
      <PageHeader eyebrow="Workspace overview" title="Dashboard home" description="Monitor datasets, AI queries, data quality, dashboards, and forecasting jobs from one analyst command center." />
      <div className="grid gap-4 md:grid-cols-4">
        <Metric label="Datasets" value="12" tone="mint" />
        <Metric label="Queries run" value="248" />
        <Metric label="Dashboards" value="7" tone="amber" />
        <Metric label="Avg health" value="86/100" tone="berry" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {[
          [Database, "Recent datasets", "Sales Q2, Customer churn, Product margin"],
          [BarChart3, "Top insight", "West region revenue declined while discount rate increased."],
          [TrendingUp, "Forecast queue", "Revenue forecast and demand forecast ready to run."]
        ].map(([Icon, title, body]) => {
          const TypedIcon = Icon as typeof Activity;
          return (
            <Panel key={title as string}>
              <TypedIcon className="text-mint" />
              <h2 className="mt-4 text-lg font-semibold text-ink">{title as string}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body as string}</p>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}

