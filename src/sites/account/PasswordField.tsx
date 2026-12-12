"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { FormField } from "@/shared/components/ui/Input";
import inputStyles from "@/shared/components/ui/Input.module.css";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import styles from "./Account.module.css";

export interface PasswordFieldProps
  extends Omit<ComponentProps<"input">, "id" | "type"> {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
}

/**
 * Accessible password input with show/hide toggle (aria-pressed) and paste/autofill support (WCAG 3.3.8).
 */
export function PasswordField({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  ...props
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const t = useT();

  return (
    <FormField
      id={id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={className}
    >
      {(controlProps) => (
        <div className={styles.passwordRow}>
          <input
            {...props}
            {...controlProps}
            type={visible ? "text" : "password"}
            required={required}
            className={`${inputStyles.control} ${styles.passwordField} ${error ? inputStyles.controlError : ""}`}
          />
          <button
            type="button"
            className={styles.togglePwdBtn}
            aria-pressed={visible}
            aria-label={
              visible
                ? t("Ẩn {label}", { label: label.toLowerCase() })
                : t("Hiện {label}", { label: label.toLowerCase() })
            }
            onClick={() => setVisible((prev) => !prev)}
          >
            {visible ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
            <span><T>{visible ? "Ẩn" : "Hiện"}</T></span>
          </button>
        </div>
      )}
    </FormField>
  );
}
