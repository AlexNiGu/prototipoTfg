import clsx from "clsx";
import styles from "./Toast.module.css";

interface ToastProps {
  message: string;
  variant?: "info" | "success" | "error";
  onClose: () => void;
}

export function Toast({ message, variant = "info", onClose }: ToastProps) {
  return (
    <div className={clsx(styles.toast, styles[variant])} role="status">
      <span>{message}</span>
      <button className={styles.close} onClick={onClose} aria-label="Cerrar">
        ×
      </button>
    </div>
  );
}
