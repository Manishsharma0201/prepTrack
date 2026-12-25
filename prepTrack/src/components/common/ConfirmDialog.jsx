
import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";
import Button from "./Button";

function ConfirmDialog({
  open,
  title = "Confirm Action",
  description,
  confirmText = "Delete",
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md
        rounded-2xl border border-line bg-surface text-heading
        p-0 shadow-xl backdrop:bg-black/50"
    >
      <div className="p-6 space-y-5">
        <div className="size-12 rounded-full bg-red-100 text-danger dark:bg-red-950 flex items-center justify-center">
          <AlertTriangle size={24} />
        </div>

        <div>
          <h2
            id="confirm-dialog-title"
            className="text-lg font-semibold"
          >
            {title}
          </h2>

          <p
            id="confirm-dialog-description"
            className="text-sm text-muted mt-2"
          >
            {description}
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            onClick={onCancel}
            autoFocus
          >
            Cancel
          </Button>

          <Button variant="danger" onClick={onConfirm}>
            {confirmText}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
