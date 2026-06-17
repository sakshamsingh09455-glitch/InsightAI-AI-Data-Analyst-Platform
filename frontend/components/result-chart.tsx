"use client";

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartSpec } from "@/lib/types";

const palette = ["#1F9D7A", "#D88A2D", "#B24B6B", "#355C7D", "#6C5B7B", "#2F4858"];

export function ResultChart({ chart, rows }: { chart: ChartSpec; rows: Record<string, unknown>[] }) {
  if (!rows.length) {
    return <div className="flex h-64 items-center justify-center rounded border border-dashed border-steel text-sm text-slate-500">No chart data</div>;
  }

  if (chart.chart_type === "kpi") {
    const metric = chart.y_axis || Object.keys(rows[0])[0];
    return (
      <div className="flex h-64 items-center justify-center rounded border border-steel bg-panel">
        <div className="text-center">
          <div className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{metric}</div>
          <div className="mt-3 text-5xl font-semibold text-ink">{String(rows[0][metric] ?? "")}</div>
        </div>
      </div>
    );
  }

  const xKey = chart.x_axis || Object.keys(rows[0])[0];
  const yKey = chart.y_axis || Object.keys(rows[0])[1] || xKey;

  if (chart.chart_type === "line" || chart.chart_type === "area") {
    return (
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={rows}>
          <CartesianGrid stroke="#D9E1E8" />
          <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Line type="monotone" dataKey={yKey} stroke="#1F9D7A" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chart.chart_type === "pie") {
    return (
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={rows} dataKey={yKey} nameKey={xKey} innerRadius={58} outerRadius={96} paddingAngle={2}>
            {rows.map((_, index) => (
              <Cell key={index} fill={palette[index % palette.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (chart.chart_type === "scatter") {
    return (
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart>
          <CartesianGrid stroke="#D9E1E8" />
          <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
          <YAxis dataKey={yKey} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Scatter data={rows} fill="#B24B6B" />
        </ScatterChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={rows}>
        <CartesianGrid stroke="#D9E1E8" vertical={false} />
        <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Bar dataKey={yKey} fill="#1F9D7A" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

