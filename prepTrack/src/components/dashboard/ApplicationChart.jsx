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

const colors = {
  Applied: "#3b82f6",
  Assessment: "#8b5cf6",
  Interview: "#f59e0b",
  Selected: "#10b981",
  Rejected: "#ef4444",
  Withdrawn: "#94a3b8",
};

function ApplicationChart() {
  const { statusDistribution, total } = useSelector(selectApplicationStats);

  const data = statusDistribution.filter((item) => item.value > 0);

  return (
    <ChartCard
      title="Application Pipeline"
      description="Distribution of your job applications"
      hasData={total > 0}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="52%"
            outerRadius="78%"
            paddingAngle={data.length > 1 ? 3 : 0}
            stroke="none"
          >
            {data.map((item) => (
              <Cell key={item.name} fill={colors[item.name] ?? "#94a3b8"} />
            ))}
          </Pie>

          <Tooltip
            labelStyle={{ color: "var(--app-heading)" }}
            itemStyle={{ color: "var(--app-heading)" }}
            contentStyle={{
              backgroundColor: "var(--app-surface)",
              border: "1px solid var(--app-line)",
              borderRadius: "10px",
              fontSize: "12px",
            }}
          />

          <Legend
            formatter={(value) => (
              <span style={{ color: "var(--app-muted)" }}>{value}</span>
            )}
            iconType="circle"
            wrapperStyle={{ fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default ApplicationChart;
