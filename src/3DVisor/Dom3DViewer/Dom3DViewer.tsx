import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { DomNode3D } from '../DomNode3D/DomNode3D';
import { mapTreeToScene } from '../../services/SceneMapperService';
import { useInspectorStore } from '../../store/useInspectorStore';
import styles from './Dom3DViewer.module.css';

export function Dom3DViewer() {
  const dom = useInspectorStore((state) => state.dom);
  const selectedId = useInspectorStore((state) => state.selectedId);
  const selectNode = useInspectorStore((state) => state.selectNode);

  const sceneNodes = useMemo(
    () => (dom ? mapTreeToScene(dom.tree, dom.pageSize) : []),
    [dom],
  );

  return (
    <div className={styles.viewer}>
      <Canvas
        camera={{ position: [4, 3, 14], fov: 50 }}
        onPointerMissed={() => selectNode(null)}   // clic en el vacío: deseleccionar
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 10, 8]} intensity={2.5} />

        {sceneNodes.map((node) => (
          <DomNode3D
            key={node.id}
            position={node.position}
            dimensions={node.dimensions}
            color={node.color}
            selected={node.id === selectedId}
            onSelect={() => selectNode(node.id)}
          />
        ))}

        <gridHelper args={[30, 30, '#24302e', '#1b2321']} position={[0, -5, 0]} />
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}