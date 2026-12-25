import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";

import { selectResources } from "../../features/learning/learningSelectors";
import EmptyState from "../common/EmptyState";

function LearningChart() {
  const resources = useSelector(selectResources);

  const displayedResources = [...resources]
    .sort((a, b) => a.progress - b.progress)
    .slice(0, 5);

  return (
    <section className="panel min-w-0">
      <div className="flex items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="font-semibold">Learning Progress</h2>
          <p className="text-xs text-muted mt-1">
            Resources that need your attention
          </p>
        </div>

        <Link
          to="/learning"
          className="text-primary text-xs font-medium flex items-center gap-1 shrink-0"
        >
          View all <ArrowUpRight size={14} />
        </Link>
      </div>

      {displayedResources.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No learning resources"
          description="Add resources to start tracking your learning progress."
        />
      ) : (
        <div className="space-y-5">
          {displayedResources.map((resource) => (
            <div key={resource.id} className="space-y-2">
              <div className="flex justify-between items-center gap-3">
                <p className="text-sm font-medium truncate">
                  {resource.title}
                </p>

                <span className="text-xs font-medium text-muted">
                  {resource.progress}%
                </span>
              </div>

              <div
                className="h-2 bg-app-bg rounded-full overflow-hidden"
                role="progressbar"
                aria-label={resource.title}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={resource.progress}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    resource.progress === 100
                      ? "bg-success"
                      : "bg-primary"
                  }`}
                  style={{ width: `${resource.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default LearningChart;