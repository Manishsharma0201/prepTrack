
import EmptyState from "../common/EmptyState";

function ChartCard({ title, hasData, children }) {
  return (
    <section className="border rounded-xl p-5 min-w-0">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>

      {hasData ? (
        <div className="h-72 w-full">{children}</div>
      ) : (
        <EmptyState
          title="Not enough data"
          description="Add records to see your analytics here."
        />
      )}
    </section>
  );
}

export default ChartCard;
