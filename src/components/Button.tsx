type ButtonVariant =
  | "primary-medium"
  | "primary-large"
  | "secondary-medium"
  | "danger-medium"
  | "danger-outline-small"
  | "icon-logout";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  asLink?: boolean;
  href?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  "primary-medium":
    "px-4 py-1.5 bg-primary text-white rounded-8 text-sm font-semibold hover:bg-blue-700 transition-colors",
  "primary-large":
    "px-6 py-2 bg-primary text-white rounded-10 text-base font-semibold hover:bg-blue-700 transition-colors",
  "secondary-medium":
    "px-3 py-1.5 bg-surface text-text-primary border border-border-control rounded-8 text-sm font-semibold hover:bg-text-muted/5 transition-colors",
  "danger-medium":
    "px-4 py-1.5 bg-danger text-white rounded-8 text-sm font-semibold hover:bg-red-700 transition-colors",
  "danger-outline-small":
    "px-2 py-0.5 text-danger border border-danger-soft rounded-6 text-xs font-semibold hover:bg-danger/5 transition-colors",
  "icon-logout":
    "p-1 bg-surface border border-border-control rounded-8 text-text-muted hover:text-primary hover:bg-text-muted/5 transition-colors",
};

export const Button = ({
  variant = "primary-medium",
  asLink = false,
  href,
  children,
  className,
  ...props
}: ButtonProps) => {
  const BaseButton = asLink ? "a" : "button";

  return (
    <BaseButton
      {...(asLink ? { href } : {})}
      className={[
        "inline-flex items-center justify-center font-semibold",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </BaseButton>
  );
};
