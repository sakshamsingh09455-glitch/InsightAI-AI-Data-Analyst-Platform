import { BarChart3, LineChart, PieChart, Table2 } from "lucide-react";
import { PageHeader, Panel } from "@/components/ui";

const charts = [
  ["Bar chart", "Compare categories, regions, products, and ranked contributors.", BarChart3],
  ["Line chart", "Track monthly revenue, demand, churn, or profit over time.", LineChart],
  ["Pie chart", "Show compact share of total when segments are few.", PieChart],
  ["Table", "Inspect raw query output and export-ready result rows.", Table2]
];

export default function ChartsPage() {
  return (
    <div>
      <PageHeader eyebrow="Visualization layer" title="Automatic chart generator" description="InsightAI chooses the best visual based on result shape, dimensions, measures, and user intent." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {charts.map(([title, body, Icon]) => {
          const TypedIcon = Icon as typeof BarChart3;
          return (
            <Panel key={title as string}>
              <TypedIcon className="text-amber" />
              <h2 className="mt-4 text-lg font-semibold text-ink">{title as string}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body as string}</p>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}

