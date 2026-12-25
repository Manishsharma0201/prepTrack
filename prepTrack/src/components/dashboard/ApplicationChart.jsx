
import { useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { selectApplicationStats } from "../../features/applications/applicationSelectors";
import ChartCard from "./ChartCard";

const COLORS = {
  Applied: "#3b82f6",
  Assessment: "#8b5cf6",
  Interview: "#f59e0b",
  Selected: "#22c55e",
  Rejected: "#ef4444",
  Withdrawn: "#94a3b8",
};

function ApplicationChart() {
  const { statusDistribution } = useSelector(
    selectApplicationStats
  );

  const data = statusDistribution.filter(
    (item) => item.value > 0
  );

  return (
    <ChartCard
      title="Application Status Distribution"
      hasData={data.length > 0}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="45%"
            outerRadius="75%"
            paddingAngle={3}
          >
            {data.map((item) => (
              <Cell
                key={item.name}
                fill={COLORS[item.name]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default ApplicationChart;
