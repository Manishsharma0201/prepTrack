
import { Inbox } from "lucide-react";

function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  children,
}) {
  return (
    <div className="flex flex-col items-center justify-center
      text-center py-12 px-4 gap-3">

      <div className="bg-primary-light text-primary
        rounded-2xl p-4">
        <Icon size={30} strokeWidth={1.5} />
      </div>

      <h3 className="font-semibold text-heading">
        {title}
      </h3>

      <p className="text-sm text-muted max-w-sm">
        {description}
      </p>

      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}

export default EmptyState;
