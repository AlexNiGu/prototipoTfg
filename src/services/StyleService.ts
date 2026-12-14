import { generateSelector } from "./DomService";

/**
 * Lee y modifica los estilos de los elementos. Recibe datos y devuelve datos, sin JSX.
 */

// Propiedades que muestra el inspector (alcance de H04)
export const INSPECTED_PROPERTIES = [
  "display",
  "position",
  "width",
  "height",
  "margin",
  "padding",
  "border",
  "box-sizing",
  "overflow",
  "z-index",
];

// Valores inline originales, para poder restablecer:
// elemento → (propiedad → valor original; '' si no tenía)
const originals = new Map<Element, Map<string, string>>();

export function getElement(document: Document, id: string): HTMLElement | null {
  return document.querySelector<HTMLElement>(id);
}

/** Valores calculados por el navegador para las propiedades del inspector. */
export function getBoxModel(
  element: HTMLElement,
  extra: string[] = [],
): Record<string, string> {
  const computed = element.ownerDocument.defaultView!.getComputedStyle(element);
  const properties = [
    ...INSPECTED_PROPERTIES,
    ...extra.filter((p) => !INSPECTED_PROPERTIES.includes(p)),
  ];

  return Object.fromEntries(
    properties.map((p) => [p, computed.getPropertyValue(p)]),
  );
}

export type ApplyResult = { ok: true } | { ok: false; error: string };

export function applyStyle(
  element: HTMLElement,
  property: string,
  value: string,
): ApplyResult {
  if (!CSS.supports(property, value)) {
    return {
      ok: false,
      error: `"${value}" no es un valor válido para ${property}`,
    };
  }

  let saved = originals.get(element);
  if (!saved) {
    saved = new Map();
    originals.set(element, saved);
  }
  if (!saved.has(property)) {
    saved.set(property, element.style.getPropertyValue(property));
  }

  element.style.setProperty(property, value);
  return { ok: true };
}

/** Deshace el cambio de una propiedad y la deja como estaba. */
export function removeStyle(element: HTMLElement, property: string): void {
  const saved = originals.get(element);
  if (!saved?.has(property)) return;

  const original = saved.get(property)!;
  if (original === "") {
    element.style.removeProperty(property); // no tenía estilo inline
  } else {
    element.style.setProperty(property, original);
  }

  saved.delete(property);
  if (saved.size === 0) originals.delete(element);
}

/** Deshace todos los cambios de todos los elementos (H06). */
export function restoreAllStyles(): void {
  originals.forEach((saved, element) => {
    saved.forEach((_, property) =>
      removeStyle(element as HTMLElement, property),
    );
  });
  originals.clear();
}

export function getModifiedProperties(element: HTMLElement): string[] {
  return [...(originals.get(element)?.keys() ?? [])];
}

/** Ids (selectores) de los elementos que tienen algún estilo modificado. */
export function getModifiedIds(): string[] {
  return [...originals.keys()].map(generateSelector);
}

/** Olvida el historial (al cargar otra página, los elementos ya no existen). */
export function clearHistory(): void {
  originals.clear();
}
