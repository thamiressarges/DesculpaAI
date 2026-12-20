import { useCallback, useEffect, useState } from "react";

export const Toast = ({
  message,
  type = "success",
  duration = 3500,
  onClose,
}: {
  message: string;
  type?: "success" | "error";
  duration?: number;
  onClose?: () => void;
}) => {
  const [visible, setVisible] = useState(true);

  const handleClose = useCallback(() => {
    setVisible(false);
    onClose?.();
  }, [onClose]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  const isSuccess = type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "flex items-center gap-3 px-4 py-3 rounded-10 border border-border-subtle text-sm font-semibold min-w-[260px] max-w-xs",
        isSuccess
          ? "bg-success-soft border-success text-success"
          : "bg-danger-soft border-danger text-danger",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="flex-shrink-0">{isSuccess ? "✓" : "!"}</span>
      <span className="text-text-primary">{message}</span>
      <button
        type="button"
        className="ml-auto flex-shrink-0 p-1 hover:opacity-70 transition-opacity"
        aria-label="Fechar notificação"
        onClick={handleClose}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
};

export const Toaster = ({
  toasts,
  onDismiss,
}: {
  toasts: { id: string; message: string; type?: "success" | "error" }[];
  onDismiss: (id: string) => void;
}) => {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto w-full">
          <Toast
            message={t.message}
            type={t.type}
            onClose={() => onDismiss(t.id)}
          />
        </div>
      ))}
    </div>
  );
};
