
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
      title="DSA Difficulty Analysis"
      hasData={data.some((item) => item.total > 0)}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="difficulty" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />

          <Bar
            dataKey="total"
            name="Total Questions"
            fill="#94a3b8"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="solved"
            name="Solved"
            fill="#2563eb"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default DSAChart;
