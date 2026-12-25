import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { CalendarDays, ArrowUpRight, Target } from "lucide-react";

import { selectUpcomingGoals } from "../../features/goals/goalSelectors";
import {
  getTodayDate,
  formatDate,
  getDaysRemaining,
} from "../../utils/dateUtils";

import EmptyState from "../common/EmptyState";
import StatusBadge from "../common/StatusBadge";

function UpcomingGoals() {
  const today = getTodayDate();

  const goals = useSelector((state) =>
    selectUpcomingGoals(state, today)
  );

  return (
    <section className="panel min-w-0">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-semibold">Upcoming Goals</h2>
          <p className="text-xs text-muted mt-1">
            Stay ahead of your deadlines
          </p>
        </div>

        <Link
          to="/goals"
          className="text-primary text-xs font-medium flex items-center gap-1 shrink-0"
        >
          View all <ArrowUpRight size={14} />
        </Link>
      </div>

      {goals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="No upcoming goals"
          description="Set preparation goals to stay on track."
        />
      ) : (
        <div className="divide-y divide-line">
          {goals.map((goal) => {
            const days = getDaysRemaining(goal.targetDate);

            return (
              <div
                key={goal.id}
                className="flex items-center gap-3 py-4"
              >
                <div className="p-2.5 rounded-lg bg-primary-light text-primary shrink-0">
                  <CalendarDays size={18} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {goal.title}
                  </p>

                  <p className="text-xs text-muted mt-1">
                    {formatDate(goal.targetDate)}
                    {" · "}
                    {days === 0 ? "Due today" : `${days}d left`}
                  </p>
                </div>

                <StatusBadge status={goal.priority} />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default UpcomingGoals;