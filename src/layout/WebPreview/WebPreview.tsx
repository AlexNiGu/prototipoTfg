import { useRef, useState, type ChangeEvent } from "react";
import styles from "./WebPreview.module.css";
import { Dom3DViewer } from "../../3DVisor/Dom3DViewer/Dom3DViewer";
import { useInspectorStore } from "../../store/useInspectorStore";
import { Spinner, Callout, Selector, Button } from "../../components";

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
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [page, setPage] = useState(TEST_PAGES[0].value);
  const [uploaded, setUploaded] = useState<{ name: string; html: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasDom = useInspectorStore((state) => state.dom !== null);
  const setSource = useInspectorStore((state) => state.setSource);

  // Si hay un archivo subido, aparece como una opción más del selector
  const options = uploaded
    ? [...TEST_PAGES, { value: uploaded.name, label: `Archivo: ${uploaded.name}` }]
    : TEST_PAGES;

  function changePage(value: string) {
    if (value === page) return;
    if (uploaded && value !== uploaded.name) setUploaded(null);
    setError(null);
    setIsLoading(true);
    setPage(value); // al cambiar src, el iframe carga la nueva página y lanza onLoad
  }

  // Lee el .html subido y lo carga en el iframe con srcdoc (mismo origen: se puede leer su DOM)
  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // permite volver a subir el mismo archivo
    if (!file) return;
    setUploaded({ name: file.name, html: await file.text() });
    setError(null);
    setIsLoading(true);
    setPage(file.name);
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
      {/* sandbox sin allow-scripts: se puede leer el DOM, pero los scripts de la página no se ejecutan */}
      <iframe
        key={page}
        ref={iframeRef}
        sandbox="allow-same-origin"
        src={uploaded ? undefined : TEST_PAGES_URL + page}
        srcDoc={uploaded?.html}
        title="Página a depurar"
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
        <Selector value={page} options={options} onChange={changePage} />
        <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
          Subir HTML
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".html,.htm"
          hidden
          onChange={handleUpload}
        />
      </div>
    </main>
  );
}