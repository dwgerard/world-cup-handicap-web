import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Series = { name: string; data: number[]; color: string };

export function GroupedBarChart({
  categories,
  series,
  horizontal,
  suffix = "%",
}: {
  categories: string[];
  series: Series[];
  horizontal?: boolean;
  suffix?: string;
}) {
  const data = categories.map((category, i) => {
    const point: Record<string, string | number> = { category };
    for (const s of series) point[s.name] = s.data[i] ?? 0;
    return point;
  });

  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout={horizontal ? "vertical" : "horizontal"}
          margin={{ top: 8, right: 8, left: horizontal ? 80 : 8, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
          {horizontal ? (
            <>
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}${suffix}`} />
              <YAxis type="category" dataKey="category" width={120} />
            </>
          ) : (
            <>
              <XAxis dataKey="category" />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}${suffix}`} />
            </>
          )}
          <Tooltip formatter={(value: number) => `${value}${suffix}`} />
          <Legend />
          {series.map((s) => (
            <Bar key={s.name} dataKey={s.name} fill={s.color} radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
