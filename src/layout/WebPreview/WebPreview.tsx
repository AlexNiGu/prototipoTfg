import { Dom3DViewer } from '../../3DVisor/Dom3DViewer/Dom3dViewer';
import styles from './WebPreview.module.css';

export function WebPreview() {
  return (
    <main className={styles.preview}>
      <Dom3DViewer />
    </main>
  );
}