import { Grip, Plus, Share2 } from "lucide-react";
import { Metric, PageHeader, Panel } from "@/components/ui";

export default function BuilderPage() {
  return (
    <div>
      <PageHeader eyebrow="Dashboard builder" title="Prompt-to-dashboard workspace" description="Create executive dashboards from a sentence, then arrange KPIs, trends, rankings, and diagnostic tables." />
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <Panel>
          <button className="inline-flex w-full items-center justify-center gap-2 rounded bg-ink px-4 py-3 text-sm font-semibold text-white">
            <Plus size={17} />
            Create dashboard
          </button>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p>Executive sales dashboard</p>
            <p>Churn monitoring dashboard</p>
            <p>Product margin dashboard</p>
          </div>
        </Panel>
        <div className="grid gap-4 md:grid-cols-2">
          <Metric label="Revenue" value="$1.28M" tone="mint" />
          <Metric label="Profit" value="$342K" tone="amber" />
          {["Monthly sales trend", "Region-wise sales", "Top products", "Customer segments"].map((title) => (
            <Panel key={title}>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-ink">{title}</h2>
                <Grip size={18} className="text-slate-400" />
              </div>
              <div className="mt-5 h-32 rounded border border-dashed border-steel bg-panel" />
            </Panel>
          ))}
          <Panel className="md:col-span-2">
            <button className="inline-flex items-center gap-2 rounded border border-steel bg-white px-4 py-2 text-sm font-semibold text-ink">
              <Share2 size={16} />
              Share report link
            </button>
          </Panel>
        </div>
      </div>
    </div>
  );
}

