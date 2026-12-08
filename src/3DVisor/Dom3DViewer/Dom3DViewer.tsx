import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { DomNode3D } from '../DomNode3D/DomNode3D';
import { mapTreeToScene } from '../../services/SceneMapperService';
import type { DomElementData, PageSize } from '../../services/types';
import styles from './Dom3DViewer.module.css';

interface Dom3DViewerProps {
  tree: DomElementData;
  pageSize: PageSize;
}

export function Dom3DViewer({ tree, pageSize }: Dom3DViewerProps) {
  // buildDomScene(nodes): solo se recalcula si cambia el árbol o el tamaño
  const sceneNodes = useMemo(
    () => mapTreeToScene(tree, pageSize),
    [tree, pageSize],
  );

  return (
    <div className={styles.viewer}>
      <Canvas camera={{ position: [4, 3, 14], fov: 50 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 10, 8]} intensity={2.5} />

        {sceneNodes.map((node) => (
          <DomNode3D
            key={node.id}
            position={node.position}
            dimensions={node.dimensions}
            color={node.color}
          />
        ))}

        <gridHelper args={[30, 30, '#24302e', '#1b2321']} position={[0, -5, 0]} />
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}