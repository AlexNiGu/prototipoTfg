import { useRef, useState } from "react";
import styles from "./WebPreview.module.css";
import { Dom3DViewer } from "../../3DVisor/Dom3DViewer/Dom3DViewer";
import { useInspectorStore } from "../../store/useInspectorStore";
import { Spinner, Callout } from "../../components";

const TEST_PAGE_URL = `${import.meta.env.BASE_URL}test-pages/landing.html`;
const VIEWPORT = { width: 1280, height: 800 };

export function WebPreview() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [error, setError] = useState<string | null>(null);

  const hasDom = useInspectorStore((state) => state.dom !== null);
  const setSource = useInspectorStore((state) => state.setSource);

  function handleLoad() {
    const document = iframeRef.current?.contentDocument;
    if (!document) {
      setError("No se puede leer la página. ¿Es de otro dominio?");
      return;
    }
    setSource(document); // ← ahora va al store
  }

  return (
    <main className={styles.preview}>
      <iframe
        ref={iframeRef}
        src={TEST_PAGE_URL}
        title="Página de prueba"
        width={VIEWPORT.width}
        height={VIEWPORT.height}
        className={styles.sourceFrame}
        onLoad={handleLoad}
      />

      {!hasDom && !error && (
        <div className={styles.status}>
          <Spinner size={24} />
        </div>
      )}
      {error && (
        <div className={styles.status}>
          <Callout variant="error">{error}</Callout>
        </div>
      )}

      {hasDom && <Dom3DViewer />}
    </main>
  );
}
