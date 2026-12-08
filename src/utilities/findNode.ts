import type { DomElementData } from '../services/types';

/** Busca un nodo por id recorriendo el árbol. */
export function findNode(node: DomElementData, id: string): DomElementData | null {
  if (node.id === id) return node;

  for (const child of node.children) {
    const found = findNode(child, id);
    if (found) return found;
  }

  return null;
}