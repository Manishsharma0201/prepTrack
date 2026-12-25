
import { useSelector } from "react-redux";
import {
  Code2,
  BookOpen,
  BriefcaseBusiness,
  Target,
} from "lucide-react";

import { selectRecentActivity } from "../../features/dashboard/dashboardSelectors";
import EmptyState from "../common/EmptyState";

const activityIcons = {
  dsa: Code2,
  learning: BookOpen,
  application: BriefcaseBusiness,
  goal: Target,
};

function RecentActivity() {
  const activity = useSelector(selectRecentActivity);

  return (
    <section className="border rounded-xl p-5 space-y-4">
      <h2 className="text-lg font-semibold">
        Recent Activity
      </h2>

      {activity.length === 0 ? (
        <EmptyState
          title="No recent activity"
          description="Your preparation activity will appear here."
        />
      ) : (
        activity.map((item) => {
          const Icon = activityIcons[item.type];

          return (
            <div
              key={item.id}
              className="flex items-start gap-3 border-b pb-3"
            >
              <div className="bg-blue-50 text-blue-600 rounded-lg p-2">
                <Icon size={18} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-medium break-words">
                  {item.title}
                </p>

                <p className="text-sm text-gray-500">
                  {item.description}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {new Date(item.timestamp).toLocaleString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    }
                  )}
                </p>
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}

export default RecentActivity;
