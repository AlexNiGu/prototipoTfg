import styles from "./Avatar.module.css";

interface AvatarProps {
  name: string;
  src?: string;
  size?: number;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Avatar({ name, src, size = 24 }: AvatarProps) {
  return (
    <span
      className={styles.avatar}
      style={{ width: size, height: size }}
      title={name}
    >
      {src ? <img src={src} alt={name} /> : getInitials(name)}
    </span>
  );
}
