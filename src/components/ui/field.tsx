import { cloneElement, isValidElement, useId, type ReactElement } from "react";

export function Field({ label, error, hint, children, className }: { label: string; error?: string; hint?: string; children: ReactElement; className?: string }) {
  const id = useId();
  const control = isValidElement<Record<string, unknown>>(children)
    ? cloneElement(children, { id, "aria-invalid": error ? true : undefined, "aria-describedby": error || hint ? `${id}-msg` : undefined })
    : children;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">{label}</label>
      {control}
      {(error || hint) && (
        <p id={`${id}-msg`} role={error ? "alert" : undefined} className={error ? "mt-1 text-xs text-red-700" : "mt-1 text-xs text-charcoal/65"}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
