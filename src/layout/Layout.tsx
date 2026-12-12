import styles from "./Layout.module.css";
import { Header } from "./Header/Header";
import { WebPreview } from "./WebPreview/WebPreview";
import { Inspector } from "./Inspector/Inspector";
import { ElementTree } from "./ElementTree/ElementTree";

export function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <ElementTree />
      <WebPreview />
      <Inspector />
    </div>
  );
}
