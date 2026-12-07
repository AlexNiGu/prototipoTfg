import styles from './AppLayout.module.css';
import { Header } from './Header/Header';
import { WebPreview } from './WebPreview/WebPreview';
import { Inspector } from './Inspector/Inspector';

export function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <WebPreview />
      <Inspector />
    </div>
  );
}