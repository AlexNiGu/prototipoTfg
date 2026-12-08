import { Html } from '@react-three/drei';
import { Chip } from '../../components';
import type { SceneNode } from '../../services/SceneMapperService';

interface SelectionLabelProps {
  node: SceneNode;
}

/** Chip HTML anclado a la esquina superior izquierda del nodo 3D. */
export function SelectionLabel({ node }: SelectionLabelProps) {
  const [x, y, z] = node.position;
  const [width, height] = node.dimensions;

  return (
    <Html
      position={[x - width / 2, y + height / 2, z]}
      style={{ pointerEvents: 'none', transform: 'translateY(-120%)' }}
    >
      <Chip selected>{node.label}</Chip>
    </Html>
  );
}