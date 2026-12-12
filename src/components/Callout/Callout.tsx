import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./Callout.module.css";

interface CalloutProps {
  variant?: "info" | "success" | "error";
  children: ReactNode;
}

export function Callout({ variant = "info", children }: CalloutProps) {
  return (
    <div className={clsx(styles.callout, styles[variant])}>{children}</div>
  );
}
