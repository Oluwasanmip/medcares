import { useId, type ComponentPropsWithoutRef } from "react";

type Props = { label: string; hint?: string; error?: string } & Omit<ComponentPropsWithoutRef<"input">, "id">;

/** Accessible text input: programmatic label, hint and error association, visible focus, 44px height. */
export function Field({ label, hint, error, className = "", ...rest }: Props) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="t-label text-fg">{label}</label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errId].filter(Boolean).join(" ") || undefined}
        className={`min-h-11 rounded-xl border-2 bg-surface px-4 py-2.5 text-fg placeholder:text-muted transition-colors disabled:opacity-60 ${error ? "border-danger" : "border-line-strong"} focus-visible:border-focus ${className}`}
        {...rest}
      />
      {hint && !error && <p id={hintId} className="t-caption text-muted">{hint}</p>}
      {error && <p id={errId} className="t-caption font-semibold text-danger">Error: {error}</p>}
    </div>
  );
}
