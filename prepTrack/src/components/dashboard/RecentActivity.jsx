import { useSelector } from "react-redux";
import {
  Code2,
  BookOpen,
  BriefcaseBusiness,
  Target,
  Activity,
} from "lucide-react";

import { selectRecentActivity } from "../../features/dashboard/dashboardSelectors";
import EmptyState from "../common/EmptyState";

const activityTypes = {
  dsa: {
    icon: Code2,
    style: "bg-primary-light text-primary",
  },
  learning: {
    icon: BookOpen,
    style: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  },
  application: {
    icon: BriefcaseBusiness,
    style: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
  goal: {
    icon: Target,
    style: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
};

function RecentActivity() {
  const activities = useSelector(selectRecentActivity);

  return (
    <section className="panel">
      <h2 className="font-semibold">Recent Activity</h2>

      <p className="text-xs text-muted mt-1 mb-4">
        Your latest preparation updates
      </p>

      {activities.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No recent activity"
          description="Your latest preparation updates will appear here."
        />
      ) : (
        <div className="divide-y divide-line">
          {activities.map((activity) => {
            const { icon: Icon, style } =
              activityTypes[activity.type] ?? {
                icon: Activity,
                style: "bg-app-bg text-muted",
              };

            return (
              <div
                key={activity.id}
                className="flex items-center gap-3 py-4"
              >
                <div className={`p-2.5 rounded-xl shrink-0 ${style}`}>
                  <Icon size={18} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {activity.title}
                  </p>

                  <p className="text-xs text-muted mt-1 truncate">
                    {activity.description}
                  </p>
                </div>

                <time
                  dateTime={activity.timestamp}
                  className="text-xs text-muted text-right shrink-0"
                >
                  {new Date(activity.timestamp).toLocaleDateString(
                    "en-IN",
                    { day: "numeric", month: "short" }
                  )}
                </time>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default RecentActivity;