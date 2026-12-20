import { Button } from "./Button";

export interface ModalConfirmDeleteProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

export const ModalConfirmDelete = ({
  open,
  onClose,
  onConfirm,
  title = "Confirmar exclusão",
  description = "Esta ação não pode ser desfeita.",
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  loading = false,
}: ModalConfirmDeleteProps) => {
  if (!open) return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      onClose();
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className="fixed inset-0 z-40"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="fixed top-1/2 left-1/2 z-50 w-[440px] max-w-full p-6 bg-surface border border-border-subtle rounded-16 text-text-primary shadow-lg transform -translate-x-1/2 -translate-y-1/2"
        onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => {
          handleKeyDown(event);
        }}
      >
        <h2 className="text-text-primary text-lg font-semibold mb-2">{title}</h2>
        <p className="text-text-secondary text-sm mb-6">{description}</p>
        <div className="flex items-center justify-end gap-3">
          <Button
            variant="secondary-medium"
            onClick={onClose}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant="danger-medium"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Excluindo..." : confirmLabel}
          </Button>
        </div>
      </div>
    </>
  );
};
