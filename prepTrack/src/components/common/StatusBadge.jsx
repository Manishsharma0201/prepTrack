
const neutral =
  "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300";

const blue =
  "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300";

const green =
  "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300";

const amber =
  "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300";

const red =
  "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300";

const violet =
  "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300";

const styles = {
  "Not Started": neutral,
  "In Progress": blue,
  Solved: green,
  Completed: green,
  Pending: amber,
  Overdue: red,

  Applied: blue,
  Assessment: violet,
  Interview: amber,
  Selected: green,
  Rejected: red,
  Withdrawn: neutral,

  Easy: green,
  Medium: amber,
  Hard: red,

  Low: neutral,
  High: red,
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full
        px-2.5 py-1 text-xs font-medium ${
          styles[status] ?? neutral
        }`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default StatusBadge;
