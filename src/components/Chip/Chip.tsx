import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./Chip.module.css";

interface ChipProps {
  selected?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export function Chip({ selected = false, onClick, children }: ChipProps) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      className={clsx(styles.chip, selected && styles.selected)}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
}
