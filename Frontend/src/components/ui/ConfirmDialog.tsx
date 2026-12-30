import { Button } from "./Button";
import { Modal } from "./Modal";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "primary";
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export const ConfirmDialog = ({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "danger",
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => (
  <Modal open={open} onClose={onCancel} title={title} description={description} size="sm">
    <div className="flex justify-end gap-3">
      <Button
        type="button"
        onClick={onCancel}
        disabled={isLoading}
        className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
      >
        {cancelLabel}
      </Button>
      <Button
        type="button"
        onClick={onConfirm}
        isLoading={isLoading}
        className={`w-auto px-4 ${
          tone === "danger" ? "bg-red-600 hover:bg-red-700" : ""
        }`}
      >
        {confirmLabel}
      </Button>
    </div>
  </Modal>
);
