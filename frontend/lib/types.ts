export type ColumnProfile = {
  name: string;
  dtype: string;
  missing_count: number;
  missing_percent: number;
  unique_count: number;
  sample_values: string[];
  outlier_count: number;
};

export type DatasetProfile = {
  row_count: number;
  column_count: number;
  duplicate_rows: number;
  quality_score: number;
  columns: ColumnProfile[];
  recommendations: string[];
};

export type Dataset = {
  id: string;
  name: string;
  filename: string;
  file_type: string;
  profile: DatasetProfile;
  preview: Record<string, unknown>[];
};

export type ChartSpec = {
  chart_type: "bar" | "line" | "pie" | "area" | "scatter" | "kpi" | "table";
  x_axis?: string | null;
  y_axis?: string | null;
  insight: string;
};

export type QueryResponse = {
  sql: string;
  columns: string[];
  rows: Record<string, unknown>[];
  chart: ChartSpec;
  explanation: string;
  follow_up_questions: string[];
};

