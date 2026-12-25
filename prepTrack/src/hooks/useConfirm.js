
import { useState } from "react";

function useConfirm() {
  const [confirmation, setConfirmation] = useState(null);

  const confirm = ({
    title,
    description,
    confirmText = "Delete",
    onConfirm,
  }) => {
    setConfirmation({
      title,
      description,
      confirmText,
      onConfirm,
    });
  };

  const cancel = () => {
    setConfirmation(null);
  };

  const handleConfirm = () => {
    const action = confirmation?.onConfirm;

    setConfirmation(null);
    action?.();
  };

  const dialogProps = {
    open: Boolean(confirmation),
    title: confirmation?.title,
    description: confirmation?.description,
    confirmText: confirmation?.confirmText,
    onConfirm: handleConfirm,
    onCancel: cancel,
  };

  return { confirm, dialogProps };
}

export default useConfirm;
