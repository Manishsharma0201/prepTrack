import { useSelector } from "react-redux";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { selectDSADifficultyStats } from "../../features/dsa/dsaSelectors";
import ChartCard from "./ChartCard";

function DSAChart() {
  const data = useSelector(selectDSADifficultyStats);

  return (
    <ChartCard
      title="DSA Performance"
      description="Total and solved problems by difficulty"
      hasData={data.some((item) => item.total > 0)}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={6}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--app-muted)"
          />

          <XAxis
            dataKey="difficulty"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "var(--app-muted)" }}
          />

          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            width={35}
            tick={{ fontSize: 12, fill: "var(--app-muted)" }}
          />

          <Tooltip
            labelStyle={{ color: "var(--app-heading)" }}
            itemStyle={{ color: "var(--app-heading)" }}
            cursor={{ fill: "var(--app-background)" }}
            contentStyle={{
              backgroundColor: "var(--app-surface)",
              border: "1px solid var(--app-line)",
              borderRadius: "10px",
              fontSize: "12px",
              color: "var(--app-heading)",
            }}
          />

          <Legend
            formatter={(value) => (
              <span style={{ color: "var(--app-muted)" }}>{value}</span>
            )}
            wrapperStyle={{ fontSize: 12 }}
          />

          <Bar
            dataKey="total"
            name="Total"
            fill="#c7d2fe"
            radius={[5, 5, 0, 0]}
            maxBarSize={32}
          />

          <Bar
            dataKey="solved"
            name="Solved"
            fill="var(--app-primary)"
            radius={[5, 5, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default DSAChart;
