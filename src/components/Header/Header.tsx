import type { ReactNode } from "react";
import styles from "./Header.module.css";

interface HeaderProps {
  title: ReactNode;
  actions?: ReactNode;
}

export function Header({ title, actions }: HeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.title}>{title}</div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
