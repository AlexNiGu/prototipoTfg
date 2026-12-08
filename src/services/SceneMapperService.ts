import type { DomElementData, PageSize } from './types';

type Vec3 = [number, number, number];

export interface SceneNode {
  id: string;
  label: string;          // ← nuevo: "article.feature-card"
  position: Vec3;
  dimensions: Vec3;
  color: string;
}

const PX_TO_UNITS = 1 / 100;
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

function getLabel(node: DomElementData): string {
  const firstClass = node.className?.split(' ')[0];
  return firstClass ? `${node.tag}.${firstClass}` : node.tag;
}

export function mapNodeToScene(
  node: DomElementData,
  depth: number,
  page: PageSize,
  layerGap: number,
): SceneNode {
  const { x, y, width, height } = node.rect;
  const centerX = x + width / 2 - page.width / 2;
  const centerY = y + height / 2 - page.height / 2;

  return {
    id: node.id,
    label: getLabel(node),
    position: [centerX * PX_TO_UNITS, -centerY * PX_TO_UNITS, depth * layerGap],
    dimensions: [width * PX_TO_UNITS, height * PX_TO_UNITS, NODE_THICKNESS],
    color: mapColor(node),
  };
}

export function mapTreeToScene(
  root: DomElementData,
  page: PageSize,
  layerGap: number,
): SceneNode[] {
  const result: SceneNode[] = [];

  function walk(node: DomElementData, depth: number) {
    if (node.rect.width > 0 && node.rect.height > 0) {
      result.push(mapNodeToScene(node, depth, page, layerGap));
    }
    node.children.forEach((child) => walk(child, depth + 1));
  }

  walk(root, 0);
  return result;
}