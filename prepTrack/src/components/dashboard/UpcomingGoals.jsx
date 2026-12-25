
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

import { selectUpcomingGoals } from "../../features/goals/goalSelectors";
import {
  getTodayDate,
  formatDate,
  getDaysRemaining,
} from "../../utils/dateUtils";
import EmptyState from "../common/EmptyState";

function UpcomingGoals() {
  const today = getTodayDate();

  const goals = useSelector((state) =>
    selectUpcomingGoals(state, today)
  );

  return (
    <section className="border rounded-xl p-5 space-y-4">
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-lg font-semibold">
          Upcoming Deadlines
        </h2>

        <Link to="/goals" className="text-sm text-blue-600">
          View all
        </Link>
      </div>

      {goals.length === 0 ? (
        <EmptyState
          title="No upcoming deadlines"
          description="Your upcoming goals will appear here."
        />
      ) : (
        goals.map((goal) => {
          const days = getDaysRemaining(goal.targetDate);

          return (
            <div
              key={goal.id}
              className="flex items-center gap-3 border-b pb-3"
            >
              <CalendarDays size={20} className="shrink-0" />

              <div className="flex-1 min-w-0">
                <p className="font-medium break-words">
                  {goal.title}
                </p>

                <p className="text-sm text-gray-500">
                  {formatDate(goal.targetDate)} · {goal.priority}
                </p>
              </div>

              <span
                className={`text-sm shrink-0 ${
                  days <= 2 ? "text-orange-600" : "text-gray-500"
                }`}
              >
                {days === 0 ? "Due today" : `${days}d left`}
              </span>
            </div>
          );
        })
      )}
    </section>
  );
}

export default UpcomingGoals;
