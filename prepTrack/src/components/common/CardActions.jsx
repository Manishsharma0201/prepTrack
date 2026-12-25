import { Pencil, Trash2 } from "lucide-react";

function CardActions({ onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1 shrink-0">
      <button
        type="button"
        onClick={onEdit}
        aria-label="Edit record"
        title="Edit"
        className="p-2 rounded-lg text-muted
          hover:bg-primary-light hover:text-primary
          transition-colors"
      >
        <Pencil size={17} />
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label="Delete record"
        title="Delete"
        className="p-2 rounded-lg text-muted
          hover:bg-red-50 dark:hover:bg-red-950 hover:text-danger
          transition-colors"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
}

export default CardActions;