"use client";

import { useState } from "react";
import { Play, UploadCloud } from "lucide-react";
import { askQuestion, uploadDataset } from "@/lib/api";
import type { Dataset, QueryResponse } from "@/lib/types";
import { ResultChart } from "@/components/result-chart";
import { DataTable, PageHeader, Panel } from "@/components/ui";

const examples = ["Show total sales by month", "Which product category had the highest profit?", "Show customer churn by region"];

export default function AnalystPage() {
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [question, setQuestion] = useState(examples[0]);
  const [result, setResult] = useState<QueryResponse | null>(null);
  const [status, setStatus] = useState("");

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("Profiling dataset...");
    setResult(null);
    try {
      setDataset(await uploadDataset(file));
      setStatus("Dataset ready.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Upload failed");
    }
  }

  async function submitQuestion() {
    if (!dataset) {
      setStatus("Upload a dataset before asking a question.");
      return;
    }
    setStatus("Generating SQL and running DuckDB query...");
    try {
      setResult(await askQuestion(dataset.id, question));
      setStatus("Answer generated.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Query failed");
    }
  }

  return (
    <div>
      <PageHeader eyebrow="AI analyst" title="Ask business questions in plain English" description="InsightAI translates your question into SQL, executes it with DuckDB, recommends a chart, and explains the result." />
      <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
        <Panel>
          <label className="flex cursor-pointer items-center gap-3 rounded border border-dashed border-steel bg-panel p-4">
            <UploadCloud className="text-mint" />
            <span>
              <span className="block text-sm font-semibold text-ink">{dataset ? dataset.name : "Upload CSV, Excel, or JSON"}</span>
              <span className="block text-xs text-slate-500">Used for this analyst session</span>
            </span>
            <input className="sr-only" type="file" accept=".csv,.xlsx,.xls,.json" onChange={handleUpload} />
          </label>
          <div className="mt-5">
            <label className="text-sm font-semibold text-ink" htmlFor="question">Question</label>
            <textarea
              id="question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              className="mt-2 h-32 w-full resize-none rounded border border-steel bg-white p-3 text-sm outline-none focus:border-mint"
            />
          </div>
          <button onClick={submitQuestion} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded bg-ink px-4 py-3 text-sm font-semibold text-white">
            <Play size={17} />
            Run analysis
          </button>
          <div className="mt-4 flex flex-wrap gap-2">
            {examples.map((example) => (
              <button key={example} onClick={() => setQuestion(example)} className="rounded border border-steel bg-white px-3 py-2 text-left text-xs text-slate-700">
                {example}
              </button>
            ))}
          </div>
          {status ? <p className="mt-4 rounded bg-panel p-3 text-sm text-slate-600">{status}</p> : null}
        </Panel>

        <div className="grid gap-5">
          {result ? (
            <>
              <Panel>
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-ink">Recommended chart</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{result.explanation}</p>
                  </div>
                  <span className="rounded bg-panel px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-mint">{result.chart.chart_type}</span>
                </div>
                <div className="mt-5">
                  <ResultChart chart={result.chart} rows={result.rows} />
                </div>
              </Panel>
              <Panel>
                <h2 className="text-lg font-semibold text-ink">Generated SQL</h2>
                <pre className="mt-3 overflow-auto rounded bg-ink p-4 text-sm text-white">{result.sql}</pre>
              </Panel>
              <Panel>
                <h2 className="mb-4 text-lg font-semibold text-ink">Result table</h2>
                <DataTable rows={result.rows} />
              </Panel>
              <Panel>
                <h2 className="text-lg font-semibold text-ink">Follow-up questions</h2>
                <div className="mt-3 grid gap-2 md:grid-cols-3">
                  {result.follow_up_questions.map((item) => (
                    <button key={item} onClick={() => setQuestion(item)} className="rounded border border-steel bg-panel p-3 text-left text-sm text-slate-700">
                      {item}
                    </button>
                  ))}
                </div>
              </Panel>
            </>
          ) : (
            <Panel className="min-h-[360px]">
              <h2 className="text-xl font-semibold text-ink">No answer yet</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Upload a dataset and run a question to generate SQL, chart metadata, an explanation, and a result table.</p>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

