import { AlertCircle } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import styles from "./Input.module.css";

export interface FormFieldProps {
  id?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: (controlProps: {
    id: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }) => ReactNode;
}

/**
 * CMP-03. Fixed top label, #947489 border token, and #9B1C1C error with AlertCircle.
 */
export function FormField({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={fieldId} className={styles.label}>
        <span>{label}</span>
        {required ? (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {children({
        id: fieldId,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}

      {hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          <AlertCircle size={16} aria-hidden="true" className={styles.errorIcon} />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export interface InputProps extends Omit<ComponentProps<"input">, "id"> {
  id?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export function Input({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  ...props
}: InputProps) {
  return (
    <FormField id={id} label={label} hint={hint} error={error} required={required}>
      {(controlProps) => (
        <input
          {...props}
          {...controlProps}
          required={required}
          className={`${styles.control} ${error ? styles.controlError : ""} ${className}`}
        />
      )}
    </FormField>
  );
}

export interface TextareaProps extends Omit<ComponentProps<"textarea">, "id"> {
  id?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export function Textarea({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  ...props
}: TextareaProps) {
  return (
    <FormField id={id} label={label} hint={hint} error={error} required={required}>
      {(controlProps) => (
        <textarea
          {...props}
          {...controlProps}
          required={required}
          className={`${styles.control} ${styles.textarea} ${error ? styles.controlError : ""} ${className}`}
        />
      )}
    </FormField>
  );
}

export interface SelectProps extends Omit<ComponentProps<"select">, "id"> {
  id?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export function Select({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <FormField id={id} label={label} hint={hint} error={error} required={required}>
      {(controlProps) => (
        <select
          {...props}
          {...controlProps}
          required={required}
          className={`${styles.control} ${error ? styles.controlError : ""} ${className}`}
        >
          {children}
        </select>
      )}
    </FormField>
  );
}
