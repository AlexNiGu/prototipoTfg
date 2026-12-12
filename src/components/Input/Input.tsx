import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { useId } from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function TextInput({ label, className, ...rest }: TextInputProps) {
  const id = useId();
  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={id}
        type="text"
        className={clsx(styles.control, className)}
        {...rest}
      />
    </div>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function TextArea({ label, className, ...rest }: TextAreaProps) {
  const id = useId();
  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={clsx(styles.control, styles.textarea, className)}
        {...rest}
      />
    </div>
  );
}
