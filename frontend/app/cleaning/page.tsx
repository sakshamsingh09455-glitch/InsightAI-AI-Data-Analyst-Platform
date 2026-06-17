import { CheckCircle2, Download, TriangleAlert } from "lucide-react";
import { Metric, PageHeader, Panel } from "@/components/ui";

export default function CleaningPage() {
  return (
    <div>
      <PageHeader eyebrow="Data quality agent" title="Profile, clean, and export analysis-ready data" description="Detect missing values, duplicates, outliers, inconsistent dates, and incorrect types before analysis." />
      <div className="grid gap-4 md:grid-cols-4">
        <Metric label="Health score" value="82/100" tone="mint" />
        <Metric label="Missing fields" value="14%" tone="amber" />
        <Metric label="Duplicates" value="235" tone="berry" />
        <Metric label="Outliers" value="8" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Panel>
          <TriangleAlert className="text-amber" />
          <h2 className="mt-4 text-lg font-semibold text-ink">Issues found</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>14% missing values in customer_age</li>
            <li>235 duplicate rows</li>
            <li>date column has inconsistent format</li>
          </ul>
        </Panel>
        <Panel>
          <CheckCircle2 className="text-mint" />
          <h2 className="mt-4 text-lg font-semibold text-ink">Cleaning plan</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Remove exact duplicates</li>
            <li>Fill missing numeric values using median</li>
            <li>Standardize date columns to ISO format</li>
          </ul>
          <button className="mt-5 inline-flex items-center gap-2 rounded bg-ink px-4 py-2 text-sm font-semibold text-white">
            <Download size={16} />
            Export cleaned CSV
          </button>
        </Panel>
      </div>
    </div>
  );
}

