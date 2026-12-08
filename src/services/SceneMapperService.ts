import type { DomElementData, PageSize } from './types';

/**
 * SceneMapperService (Figura 12)
 * - mapNodeToScene(node)
 * - mapColor(node)
 * Todos los cálculos de posicionamiento en la representación 3D han side realizados con IA
 */

type Vec3 = [number, number, number];

export interface SceneNode {
  id: string;
  position: Vec3;
  dimensions: Vec3;
  color: string;
}

const PX_TO_UNITS = 1 / 100;  // 100 px = 1 unidad 3D
const LAYER_GAP = 0.6;        // separación en Z entre niveles del DOM
const NODE_THICKNESS = 0.05;

export function mapColor(node: DomElementData): string {
  switch (node.tag) {
    case 'header':
    case 'footer':
    case 'nav':
      return '#3b6e8f';   // azul
    case 'section':
    case 'main':
      return '#4a5a57';   // gris verdoso
    case 'article':
      return '#3f8f6b';   // verde
    default:
      return '#2f3b39';   // contenedores (html, body)
  }
}

export function mapNodeToScene(
  node: DomElementData,
  depth: number,
  page: PageSize,
): SceneNode {
  const { x, y, width, height } = node.rect;

  // 1. Del centro del elemento al centro de la página (en px)
  const centerX = x + width / 2 - page.width / 2;
  const centerY = y + height / 2 - page.height / 2;

  return {
    id: node.id,
    position: [
      centerX * PX_TO_UNITS,
      -centerY * PX_TO_UNITS,   // 2. En el DOM, Y crece hacia abajo; en 3D, hacia arriba
      depth * LAYER_GAP,        // 3. La profundidad del DOM va en Z
    ],
    dimensions: [width * PX_TO_UNITS, height * PX_TO_UNITS, NODE_THICKNESS],
    color: mapColor(node),
  };
}

/** Recorre todo el árbol y devuelve una lista plana de nodos 3D (Recursividad del DOM). */
export function mapTreeToScene(
  root: DomElementData,
  page: PageSize,
): SceneNode[] {
  const result: SceneNode[] = [];

  function walk(node: DomElementData, depth: number) {
    // Un elemento sin tamaño no se ve en la página: no lo pintamos
    if (node.rect.width > 0 && node.rect.height > 0) {
      result.push(mapNodeToScene(node, depth, page));
    }
    node.children.forEach((child) => walk(child, depth + 1));
  }

  walk(root, 0);
  return result;
}