"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { uploadDataset } from "@/lib/api";
import type { Dataset } from "@/lib/types";
import { DataTable, Metric, PageHeader, Panel } from "@/components/ui";

export default function DatasetsPage() {
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      setDataset(await uploadDataset(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHeader eyebrow="Dataset intake" title="Upload and profile data" description="Load CSV, Excel, or JSON files and let InsightAI inspect schema, missing values, duplicates, outliers, and recommended questions." />
      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <Panel>
          <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded border border-dashed border-steel bg-panel p-6 text-center">
            <UploadCloud className="text-mint" size={36} />
            <span className="mt-4 text-sm font-semibold text-ink">{loading ? "Uploading..." : "Choose a dataset"}</span>
            <span className="mt-2 text-xs leading-5 text-slate-500">CSV, XLSX, XLS, or JSON</span>
            <input className="sr-only" type="file" accept=".csv,.xlsx,.xls,.json" onChange={handleUpload} />
          </label>
          {error ? <p className="mt-3 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
          {dataset ? (
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p><strong className="text-ink">Dataset:</strong> {dataset.name}</p>
              <p><strong className="text-ink">File:</strong> {dataset.filename}</p>
              <p><strong className="text-ink">ID:</strong> {dataset.id}</p>
            </div>
          ) : null}
        </Panel>

        <div className="grid gap-5">
          {dataset ? (
            <>
              <div className="grid gap-3 md:grid-cols-4">
                <Metric label="Rows" value={dataset.profile.row_count} />
                <Metric label="Columns" value={dataset.profile.column_count} tone="mint" />
                <Metric label="Duplicates" value={dataset.profile.duplicate_rows} tone="amber" />
                <Metric label="Health score" value={`${dataset.profile.quality_score}/100`} tone="berry" />
              </div>
              <Panel>
                <h2 className="text-lg font-semibold text-ink">Schema</h2>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {dataset.profile.columns.map((column) => (
                    <div key={column.name} className="rounded border border-steel bg-panel p-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-ink">{column.name}</span>
                        <span className="text-xs text-slate-500">{column.dtype}</span>
                      </div>
                      <p className="mt-2 text-xs text-slate-600">{column.missing_percent}% missing · {column.unique_count} unique · {column.outlier_count} outliers</p>
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel>
                <h2 className="mb-4 text-lg font-semibold text-ink">Preview</h2>
                <DataTable rows={dataset.preview} />
              </Panel>
            </>
          ) : (
            <Panel>
              <h2 className="text-lg font-semibold text-ink">Ready for a dataset</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Once uploaded, schema and quality signals will appear here.</p>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

