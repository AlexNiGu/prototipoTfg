import { useState } from "react";
import { Edges } from "@react-three/drei";

/**
 * DomNode3D (Figura 11)
 * - setPosition(position)            → prop `position`
 * - setDimensions(width, height, depth) → prop `dimensions`
 * - setSelected(selected)            → prop `selected`
 * - setVisible(visible)              → prop `visible`
 * - updateAppearance()               → se recalcula solo al cambiar las props
 */

type Vec3 = [number, number, number];

interface DomNode3DProps {
  position: Vec3;
  dimensions: Vec3; // [ancho, alto, grosor]
  color?: string;
  selected?: boolean; // Le cambia el color a los border del contenedor usando el edgeColor
  visible?: boolean;
  onSelect?: () => void;
}

const COLORS = {
  base: "#2f3b39",
  edge: "#5c6b68",
  hover: "#cfd8d6",
  selected: "#2dd4bf",
};

export function DomNode3D({
  position,
  dimensions,
  color = COLORS.base,
  selected = false,
  visible = true,
  onSelect,
}: DomNode3DProps) {
  const [hovered, setHovered] = useState(false);

  // updateAppearance(): el color del borde depende del estado
  const edgeColor = selected
    ? COLORS.selected
    : hovered
      ? COLORS.hover
      : COLORS.edge;

  return (
    <mesh
      position={position}
      visible={visible}
      onClick={(e) => {
        e.stopPropagation(); // que el clic no atraviese a los nodos de detrás
        onSelect?.();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <boxGeometry args={dimensions} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={selected ? 1 : 0.85}
      />
      <Edges color={edgeColor} />
    </mesh>
  );
}
