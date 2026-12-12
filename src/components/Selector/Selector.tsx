import styles from "./Selector.module.css";

interface Option {
  value: string;
  label: string;
}

interface SelectorProps {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
}

export function Selector({ value, options, onChange }: SelectorProps) {
  return (
    <select
      className={styles.selector}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
