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

  const height = horizontal ? Math.max(280, categories.length * 52 + 80) : 240;

  return (
    <div className={`chart-wrap${horizontal ? " horizontal" : ""}`} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart
          data={data}
          layout={horizontal ? "vertical" : "horizontal"}
          margin={
            horizontal
              ? { top: 8, right: 16, left: 8, bottom: 8 }
              : { top: 8, right: 8, left: 0, bottom: 48 }
          }
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
          {horizontal ? (
            <>
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}${suffix}`} />
              <YAxis
                type="category"
                dataKey="category"
                width={130}
                tick={{ fontSize: 12 }}
                interval={0}
              />
            </>
          ) : (
            <>
              <XAxis
                dataKey="category"
                interval={0}
                angle={-28}
                textAnchor="end"
                height={56}
                tick={{ fontSize: 11 }}
              />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}${suffix}`} width={36} />
            </>
          )}
          <Tooltip formatter={(value: number) => `${value}${suffix}`} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          {series.map((s) => (
            <Bar key={s.name} dataKey={s.name} fill={s.color} radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
