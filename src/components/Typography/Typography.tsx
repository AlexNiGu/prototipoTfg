import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./Typography.module.css";

interface TitleProps {
  level?: 1 | 2 | 3;
  children: ReactNode;
}

export function Title({ level = 2, children }: TitleProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={clsx(styles.title, styles[`h${level}`])}>{children}</Tag>
  );
}

interface TextProps {
  muted?: boolean;
  mono?: boolean;
  children: ReactNode;
}

export function Text({ muted = false, mono = false, children }: TextProps) {
  return (
    <p
      className={clsx(styles.text, muted && styles.muted, mono && styles.mono)}
    >
      {children}
    </p>
  );
}
