import { type ChangeEvent, useState } from "react";

export const InputText = ({
  value,
  onChange,
  label,
  placeholder,
  className,
  ...props
}: {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="text-text-primary text-sm font-semibold block">
          {label}
        </label>
      )}
      <input
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full h-10 px-3 border border-border-control bg-surface text-text-primary rounded-0 focus:outline-none focus:ring-1 focus:ring-primary transition-colors disabled:bg-gray-50 disabled:text-gray-400"
        {...props}
      />
    </div>
  );
};

export const InputPassword = ({
  value,
  onChange,
  label,
  placeholder,
  className,
  ...props
}: {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="text-text-primary text-sm font-semibold block">
          {label}
        </label>
      )}
      <div className="relative w-full">
        <input
          type={visible ? "text" : "password"}
          value={value ?? ""}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="w-full h-10 px-3 border border-border-control bg-surface text-text-primary rounded-0 focus:outline-none focus:ring-1 focus:ring-primary transition-colors disabled:bg-gray-50 disabled:text-gray-400 pr-10"
          {...props}
        />
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.92M9.9 4.11A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72 8.72a18.45 18.45 0 0 1-5.06-5.92A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8 0 0-8.5-9.5-11-8z" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export const Textarea = ({
  value,
  onChange,
  label,
  placeholder,
  className,
  ...props
}: {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="text-text-primary text-sm font-semibold block">
          {label}
        </label>
      )}
      <textarea
        value={value ?? ""}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full min-h-[128px] px-3 py-2 border border-border-control bg-surface text-text-primary rounded-0 focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none disabled:bg-gray-50 disabled:text-gray-400"
        {...props}
      />
    </div>
  );
};
