import { LineChart, Sigma, TrendingUp } from "lucide-react";
import { PageHeader, Panel } from "@/components/ui";

export default function ForecastingPage() {
  return (
    <div>
      <PageHeader eyebrow="ML forecasting" title="Forecast revenue, demand, churn, and anomalies" description="Prepare time-series jobs with horizons, confidence intervals, model metrics, and downloadable forecast outputs." />
      <div className="grid gap-5 md:grid-cols-3">
        {[
          [TrendingUp, "Revenue forecast", "Prophet or ARIMA baseline with confidence intervals."],
          [LineChart, "Demand forecast", "Seasonality-aware model for inventory and planning."],
          [Sigma, "Anomaly detection", "Flag unusual spikes, drops, and segment-level breaks."]
        ].map(([Icon, title, body]) => {
          const TypedIcon = Icon as typeof LineChart;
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

