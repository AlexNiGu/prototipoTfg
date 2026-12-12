import { useMemo, useRef, type ComponentRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { DomNode3D } from "../DomNode3D/DomNode3D";
import { SelectionLabel } from "./SelectionLabel";
import { ViewerToolbar } from "./ViewerToolbar";
import { mapTreeToScene } from "../../services/SceneMapperService";
import { useInspectorStore } from "../../store/useInspectorStore";
import styles from "./Dom3DViewer.module.css";

export function Dom3DViewer() {
  const dom = useInspectorStore((state) => state.dom);
  const selectedId = useInspectorStore((state) => state.selectedId);
  const layerGap = useInspectorStore((state) => state.layerGap);
  const selectNode = useInspectorStore((state) => state.selectNode);

  // Referencia a los OrbitControls para poder resetear la cámara
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  // buildDomScene: ahora también depende de la separación
  const sceneNodes = useMemo(
    () => (dom ? mapTreeToScene(dom.tree, dom.pageSize, layerGap) : []),
    [dom, layerGap],
  );

  const selectedNode = sceneNodes.find((node) => node.id === selectedId);

  // resetCamera() (Figura 11)
  function resetCamera() {
    controlsRef.current?.reset();
  }

  return (
    <div className={styles.viewer}>
      <Canvas
        camera={{ position: [4, 3, 14], fov: 50 }}
        onPointerMissed={() => selectNode(null)}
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

        {selectedNode && <SelectionLabel node={selectedNode} />}

        <gridHelper
          args={[30, 30, "#24302e", "#1b2321"]}
          position={[0, -5, 0]}
        />
        <OrbitControls ref={controlsRef} makeDefault />
      </Canvas>

      {/* HTML normal, por encima del Canvas */}
      <ViewerToolbar onResetCamera={resetCamera} />
    </div>
  );
}
