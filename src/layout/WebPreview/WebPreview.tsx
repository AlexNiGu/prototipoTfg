import { useRef, useState } from "react";
import styles from "./WebPreview.module.css";
import { Dom3DViewer } from "../../3DVisor/Dom3DViewer/Dom3DViewer";
import { useInspectorStore } from "../../store/useInspectorStore";
import { Spinner, Callout, Selector } from "../../components";

// Páginas de prueba disponibles (public/test-pages). H01
const TEST_PAGES = [
  { value: "landing.html", label: "Página de ejemplo" },
  { value: "reto-1-tamanos.html", label: "Reto 1 · Ancho y alto" },
  { value: "reto-2-espaciado.html", label: "Reto 2 · Margin y padding" },
  { value: "reto-3-display-position.html", label: "Reto 3 · Display y position" },
];

// BASE_URL respeta la ruta de GitHub Pages (/prototipoTfg/)
const TEST_PAGES_URL = `${import.meta.env.BASE_URL}test-pages/`;
const VIEWPORT = { width: 1280, height: 800 };

export function WebPreview() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [page, setPage] = useState(TEST_PAGES[0].value);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasDom = useInspectorStore((state) => state.dom !== null);
  const setSource = useInspectorStore((state) => state.setSource);

  function changePage(value: string) {
    if (value === page) return;
    setError(null);
    setIsLoading(true);
    setPage(value); // al cambiar src, el iframe carga la nueva página y lanza onLoad
  }

  function handleLoad() {
    setIsLoading(false);
    const document = iframeRef.current?.contentDocument;
    if (!document) {
      setError("No se puede leer la página. ¿Es de otro dominio?");
      return;
    }
    setSource(document); // mide la página nueva, borra la selección y el historial
  }

  return (
    <main className={styles.preview}>
      <iframe
        ref={iframeRef}
        src={TEST_PAGES_URL + page}
        title="Página de prueba"
        width={VIEWPORT.width}
        height={VIEWPORT.height}
        className={styles.sourceFrame}
        onLoad={handleLoad}
      />

      {hasDom && !error && <Dom3DViewer />}

      {isLoading && !error && (
        <div className={styles.status}>
          <Spinner size={24} />
        </div>
      )}
      {error && (
        <div className={styles.status}>
          <Callout variant="error">{error}</Callout>
        </div>
      )}

      <div className={styles.pageBar}>
        <Selector value={page} options={TEST_PAGES} onChange={changePage} />
      </div>
    </main>
  );
}