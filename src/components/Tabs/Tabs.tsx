import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./Tabs.module.css";

export function TabGroup({ children }: { children: ReactNode }) {
  return (
    <div className={styles.group} role="tablist">
      {children}
    </div>
  );
}

interface TabProps {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
}

export function Tab({ selected, onSelect, children }: TabProps) {
  return (
    <button
      role="tab"
      aria-selected={selected}
      className={clsx(styles.tab, selected && styles.selected)}
      onClick={onSelect}
    >
      {children}
    </button>
  );
}
