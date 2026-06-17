import clsx from "clsx";

export function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={clsx("rounded border border-steel bg-white/94 p-5 shadow-soft backdrop-blur", className)}>{children}</section>;
}

export function Metric({ label, value, tone = "ink" }: { label: string; value: string | number; tone?: "ink" | "mint" | "amber" | "berry" }) {
  const color = {
    ink: "text-ink",
    mint: "text-mint",
    amber: "text-amber",
    berry: "text-berry"
  }[tone];

  return (
    <div className="rounded border border-steel bg-panel p-4">
      <div className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{label}</div>
      <div className={clsx("mt-2 text-2xl font-semibold", color)}>{value}</div>
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="mb-6 flex flex-col gap-3 rounded border border-steel bg-white/88 p-5 shadow-soft backdrop-blur md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mint">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </header>
  );
}

export function DataTable({ rows }: { rows: Record<string, unknown>[] }) {
  const columns = rows[0] ? Object.keys(rows[0]) : [];
  return (
    <div className="scrollbar-thin overflow-auto rounded border border-steel">
      <table className="min-w-full divide-y divide-steel text-sm">
        <thead className="bg-panel">
          <tr>
            {columns.map((column) => (
              <th key={column} className="whitespace-nowrap px-3 py-2 text-left font-semibold text-slate-700">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-steel bg-white">
          {rows.slice(0, 50).map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column} className="whitespace-nowrap px-3 py-2 text-slate-700">
                  {String(row[column] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

