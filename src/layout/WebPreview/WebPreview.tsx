import styles from './WebPreview.module.css';
import { Dom3DViewer } from '../../3DVisor/Dom3DViewer/Dom3DViewer';
import { mockPage, mockPageSize } from '../../3DVisor/mocks/mockPage';

export function WebPreview() {
  return (
    <main className={styles.preview}>
      <Dom3DViewer tree={mockPage} pageSize={mockPageSize} />
    </main>
  );
}