
const statusStyles = {
  "Not Started": "bg-slate-100 text-slate-600",
  "In Progress": "bg-blue-50 text-blue-700",
  Solved: "bg-green-50 text-green-700",
  Completed: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Overdue: "bg-red-50 text-red-700",

  Applied: "bg-blue-50 text-blue-700",
  Assessment: "bg-violet-50 text-violet-700",
  Interview: "bg-amber-50 text-amber-700",
  Selected: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
  Withdrawn: "bg-slate-100 text-slate-600",

  Easy: "bg-green-50 text-green-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-red-50 text-red-700",

  Low: "bg-slate-100 text-slate-600",
  High: "bg-red-50 text-red-700",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5
        px-2.5 py-1 rounded-full text-xs font-medium
        ${statusStyles[status] ?? "bg-slate-100 text-slate-600"}
      `}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default StatusBadge;
