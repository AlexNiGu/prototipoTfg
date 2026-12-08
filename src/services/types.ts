export interface Rect {
  x: number;      // px desde la izquierda de la página
  y: number;      // px desde arriba de la página
  width: number;  // px
  height: number; // px
}

export interface DomElementData {
  id: string;
  tag: string;
  className?: string;
  rect: Rect;
  children: DomElementData[];
}

export interface PageSize {
  width: number;
  height: number;
}