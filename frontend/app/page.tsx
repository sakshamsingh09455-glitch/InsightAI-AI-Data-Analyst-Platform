import Link from "next/link";
import { ArrowRight, Database, LineChart, MessageSquareText, Sparkles } from "lucide-react";
import { Metric, Panel } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="grid gap-6">
      <section className="relative min-h-[520px] overflow-hidden rounded border border-steel bg-white/78 p-6 shadow-soft backdrop-blur md:p-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mint">AI analytics workspace</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight text-ink md:text-6xl">InsightAI</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            A professional full-stack platform for uploading business data, asking plain-English questions, generating SQL, visualizing answers, and assembling dashboards.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/datasets" className="inline-flex items-center gap-2 rounded bg-ink px-5 py-3 text-sm font-semibold text-white">
              <Database size={18} />
              Upload data
            </Link>
            <Link href="/analyst" className="inline-flex items-center gap-2 rounded border border-steel bg-white px-5 py-3 text-sm font-semibold text-ink">
              <MessageSquareText size={18} />
              Ask InsightAI
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          <Metric label="Analytics engine" value="DuckDB" tone="mint" />
          <Metric label="Frontend" value="Next.js" tone="amber" />
          <Metric label="Backend" value="FastAPI" tone="berry" />
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Natural language to SQL", "Schema-aware generation with validation-ready execution."],
          ["Automatic charts", "Bar, line, pie, scatter, KPI, and table recommendations."],
          ["Dashboard builder", "Prompt-driven executive dashboards with reusable widgets."]
        ].map(([title, body]) => (
          <Panel key={title}>
            <Sparkles className="text-mint" size={20} />
            <h2 className="mt-4 text-lg font-semibold text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
          </Panel>
        ))}
      </div>

      <Panel>
        <div className="flex items-center gap-3">
          <LineChart className="text-amber" />
          <h2 className="text-xl font-semibold text-ink">MVP outcome</h2>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Upload a dataset, ask “Show total sales by month,” and the platform returns generated SQL, a result table, a chart, and a business explanation.
        </p>
      </Panel>
    </div>
  );
}
