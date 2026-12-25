const variants = {
  indigo: "bg-primary-light text-primary",
  blue: "bg-sky-100 text-sky-700",
  amber: "bg-amber-100 text-amber-700",
  green: "bg-emerald-100 text-emerald-700",
};

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  variant = "indigo",
}) {
  return (
    <div className="panel min-w-0 transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted">
          {title}
        </p>

        {Icon && (
          <div className={`p-3 rounded-xl shrink-0 ${variants[variant]}`}>
            <Icon size={21} strokeWidth={1.8} />
          </div>
        )}
      </div>

      <p className="mt-3 text-3xl font-bold tracking-tight">
        {value}
      </p>

      <p className="mt-2 text-xs text-muted">
        {description}
      </p>
    </div>
  );
}

export default StatCard;