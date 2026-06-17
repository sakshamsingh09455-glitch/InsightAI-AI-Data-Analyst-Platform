import { Download, Share2 } from "lucide-react";
import { Metric, PageHeader, Panel } from "@/components/ui";

export default function SharedReportPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <PageHeader eyebrow="Shared report" title="Executive sales dashboard" description={`Public report link: ${params.id}`} />
      <div className="grid gap-4 md:grid-cols-3">
        <Metric label="Revenue" value="$1.28M" tone="mint" />
        <Metric label="Profit" value="$342K" tone="amber" />
        <Metric label="Quality" value="91/100" tone="berry" />
      </div>
      <Panel className="mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Report snapshot</h2>
          <div className="flex gap-2">
            <button className="rounded border border-steel p-2 text-ink" title="Share"><Share2 size={17} /></button>
            <button className="rounded border border-steel p-2 text-ink" title="Download"><Download size={17} /></button>
          </div>
        </div>
        <div className="mt-5 h-80 rounded border border-dashed border-steel bg-panel" />
      </Panel>
    </div>
  );
}

