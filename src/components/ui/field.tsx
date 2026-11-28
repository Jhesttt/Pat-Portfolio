import { CircleAlert, CircleCheck } from "lucide-react";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

type FieldShellProps = {
  /** Required. Used to link the label, help text and message to the control. */
  id: string;
  label: string;
  help?: string;
  error?: string;
  success?: string;
  children: (describedBy: string | undefined) => ReactNode;
};

/**
 * Label, control, then help or feedback text.
 * Errors and success are icon plus words, never colour alone, and are linked with aria-describedby.
 */
function FieldShell({ id, label, help, error, success, children }: FieldShellProps) {
  const helpId = help ? `${id}-help` : undefined;
  const messageId = error || success ? `${id}-message` : undefined;
  const describedBy = [helpId, messageId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-label text-label font-bold text-ink">
        {label}
      </label>
      {children(describedBy)}
      {help ? (
        <p id={helpId} className="text-body-sm text-ink-soft">
          {help}
        </p>
      ) : null}
      {error ? (
        <p id={messageId} role="alert" className="flex items-start gap-2 text-body-sm font-semibold text-danger">
          <CircleAlert aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
          {error}
        </p>
      ) : null}
      {success ? (
        <p id={messageId} role="status" className="flex items-start gap-2 text-body-sm font-semibold text-success">
          <CircleCheck aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
          {success}
        </p>
      ) : null}
    </div>
  );
}

// 2px border-strong outline on white. The outline is the boundary a person needs to find the field.
const control =
  "w-full rounded-md border-2 border-border-strong bg-surface-white px-4 py-3 text-body-md text-ink " +
  "placeholder:text-ink-soft transition-[border-color] duration-150 ease-out " +
  "aria-[invalid=true]:border-danger disabled:cursor-not-allowed disabled:opacity-60";

type FieldBase = Omit<FieldShellProps, "children">;

export function TextField({
  id,
  label,
  help,
  error,
  success,
  className = "",
  ...props
}: FieldBase & Omit<InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <FieldShell id={id} label={label} help={help} error={error} success={success}>
      {(describedBy) => (
        <input
          id={id}
          className={`${control} min-h-12 ${className}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...props}
        />
      )}
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  help,
  error,
  success,
  className = "",
  ...props
}: FieldBase & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  return (
    <FieldShell id={id} label={label} help={help} error={error} success={success}>
      {(describedBy) => (
        <textarea
          id={id}
          className={`${control} min-h-36 resize-y ${className}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...props}
        />
      )}
    </FieldShell>
  );
}
