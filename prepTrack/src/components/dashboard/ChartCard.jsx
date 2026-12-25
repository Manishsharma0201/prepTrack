import EmptyState from "../common/EmptyState";
import { ChartNoAxesCombined } from "lucide-react";

function ChartCard({
  title,
  description,
  hasData,
  children,
}) {
  return (
    <section className="panel min-w-0">
      <div className="mb-5">
        <h2 className="text-base font-semibold">
          {title}
        </h2>

        {description && (
          <p className="text-xs text-muted mt-1">
            {description}
          </p>
        )}
      </div>

      <div className="h-72 min-w-0">
        {hasData ? (
          children
        ) : (
          <div className="h-full flex items-center justify-center">
            <EmptyState
              icon={ChartNoAxesCombined}
              title="Not enough data yet"
              description="Add preparation records to view your analytics."
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default ChartCard;