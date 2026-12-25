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
            stroke="var(--color-line)"
          />

          <XAxis
            dataKey="difficulty"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "var(--color-muted)" }}
          />

          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            width={35}
            tick={{ fontSize: 12, fill: "var(--color-muted)" }}
          />

          <Tooltip
            cursor={{ fill: "var(--color-app-bg)" }}
            contentStyle={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-line)",
              borderRadius: "10px",
              fontSize: "12px",
              color: "var(--color-heading)",
            }}
          />

          <Legend wrapperStyle={{ fontSize: 12 }} />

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
            fill="var(--color-primary)"
            radius={[5, 5, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default DSAChart;