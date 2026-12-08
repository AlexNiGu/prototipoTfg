import { useRef, useState } from 'react';
import styles from './WebPreview.module.css';
import { Dom3DViewer } from '../../3DVisor/Dom3DViewer/Dom3DViewer';
import { extractDom, type ExtractedDom } from '../../services/DomService';
import { Spinner, Callout } from '../../components';

const TEST_PAGE_URL = `${import.meta.env.BASE_URL}test-pages/landing.html`;

// Tamaño de "pantalla" con el que se pinta la página de prueba
const VIEWPORT = { width: 1280, height: 800 };

export function WebPreview() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [dom, setDom] = useState<ExtractedDom | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Se llama cuando el iframe ha terminado de cargar la página
  function handleLoad() {
    const document = iframeRef.current?.contentDocument;

    if (!document) {
      setError('No se puede leer la página. ¿Es de otro dominio?');
      return;
    }

    setDom(extractDom(document));
  }

  return (
    <main className={styles.preview}>
      {/* La página real: se pinta, pero no se ve */}
      <iframe
        ref={iframeRef}
        src={TEST_PAGE_URL}
        title="Página de prueba"
        width={VIEWPORT.width}
        height={VIEWPORT.height}
        className={styles.sourceFrame}
        onLoad={handleLoad}
      />

      {!dom && !error && (
        <div className={styles.status}><Spinner size={24} /></div>
      )}

      {error && (
        <div className={styles.status}><Callout variant="error">{error}</Callout></div>
      )}

      {dom && <Dom3DViewer tree={dom.tree} pageSize={dom.pageSize} />}
    </main>
  );
}