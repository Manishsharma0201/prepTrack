
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { selectResources } from "../../features/learning/learningSelectors";
import EmptyState from "../common/EmptyState";

function LearningChart() {
  const resources = useSelector(selectResources);

  const displayedResources = [...resources]
    .sort((a, b) => a.progress - b.progress)
    .slice(0, 5);

  return (
    <section className="border rounded-xl p-5 space-y-4">
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-lg font-semibold">
          Learning Progress
        </h2>

        <Link to="/learning" className="text-sm text-blue-600">
          View all
        </Link>
      </div>

      {resources.length === 0 ? (
        <EmptyState
          title="No learning resources"
          description="Add resources to track your learning progress."
        />
      ) : (
        displayedResources.map((resource) => (
          <div key={resource.id} className="space-y-2">
            <div className="flex justify-between gap-3">
              <span className="font-medium break-words min-w-0">
                {resource.title}
              </span>

              <span className="text-sm shrink-0">
                {resource.progress}%
              </span>
            </div>

            <div
              className="h-2 bg-gray-200 rounded-full overflow-hidden"
              role="progressbar"
              aria-label={resource.title}
              aria-valuenow={resource.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`h-full rounded-full ${
                  resource.progress === 100
                    ? "bg-green-500"
                    : "bg-blue-600"
                }`}
                style={{ width: `${resource.progress}%` }}
              />
            </div>

            <p className="text-xs text-gray-500">
              {resource.category}
            </p>
          </div>
        ))
      )}
    </section>
  );
}

export default LearningChart;
