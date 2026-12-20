type PillVariant = "default" | "active";

interface PillProps {
  variant?: PillVariant;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<PillVariant, string> = {
  default:
    "px-3 py-1 border border-border-subtle rounded-full text-xs font-semibold text-text-muted bg-surface",
  active:
    "px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold",
};

export const Pill = ({ variant = "default", className, children }: PillProps) => {
  return (
    <span
      className={[
        "inline-flex items-center justify-center whitespace-nowrap",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
};
