/**
 * Extrae y transforma el DOM de la página cargada. Recibe datos y devuelve datos, sin JSX.
 */
import type { DomElementData, PageSize } from "./types";

export interface ExtractedDom {
  tree: DomElementData;
  pageSize: PageSize;
}

// Etiquetas que existen en el DOM pero no se pintan
const IGNORED_TAGS = new Set([
  "HEAD",
  "SCRIPT",
  "STYLE",
  "META",
  "LINK",
  "TITLE",
  "NOSCRIPT",
  "TEMPLATE",
]);

/**
 * Crea un selector único con la ruta desde <html>:
 * "html > body:nth-child(2) > main:nth-child(2)"
 * Lo usamos como id del nodo.
 */
export function generateSelector(element: Element): string {
  const parts: string[] = [];
  let current: Element | null = element;

  while (current) {
    const tag = current.tagName.toLowerCase();
    const parent: Element | null = current.parentElement;

    if (!parent) {
      parts.unshift(tag); // hemos llegado a <html>
      break;
    }

    const index = Array.from(parent.children).indexOf(current) + 1;
    parts.unshift(`${tag}:nth-child(${index})`);
    current = parent;
  }

  return parts.join(" > ");
}

/** Convierte un elemento (y todos sus hijos) en DomElementData. */
export function processElement(element: Element): DomElementData {
  const win = element.ownerDocument.defaultView;
  const box = element.getBoundingClientRect();

  return {
    id: generateSelector(element),
    tag: element.tagName.toLowerCase(),
    className: element.getAttribute("class") ?? undefined,
    rect: {
      // getBoundingClientRect es relativo a la ventana: sumamos el scroll
      // para que sea relativo a la página entera
      x: box.left + (win?.scrollX ?? 0),
      y: box.top + (win?.scrollY ?? 0),
      width: box.width,
      height: box.height,
    },
    children: Array.from(element.children)
      .filter((child) => !IGNORED_TAGS.has(child.tagName))
      .map(processElement),
  };
}

/** Punto de entrada: recibe el document de la página y devuelve árbol + tamaño. */
export function extractDom(document: Document): ExtractedDom {
  const root = document.documentElement;
  return {
    tree: processElement(root),
    pageSize: {
      width: root.scrollWidth,
      height: root.scrollHeight,
    },
  };
}
