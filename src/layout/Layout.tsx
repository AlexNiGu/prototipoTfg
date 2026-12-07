import styles from './Layout.module.css';
import { Header } from './Header/Header';
import { WebPreview } from './WebPreview/WebPreview';
import { Inspector } from './Inspector/Inspector';
import { DomTree } from './DomTree/DomTree';

export function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <DomTree />
      <WebPreview />
      <Inspector />
    </div>
  );
}