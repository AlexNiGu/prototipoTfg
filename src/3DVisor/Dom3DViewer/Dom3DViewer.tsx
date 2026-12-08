import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import styles from './Dom3DViewer.module.css';

/**
 * - initializeScene()   ← fase 1 (esto)
 * - buildDomScene(nodes)
 * - createNodeObject(node)
 * - updateNode(nodeId)
 * - selectNode(nodeId)
 * - removeNode(nodeId)
 * - resetCamera()
 * - clearScene()
 * - renderScene()       ← lo hace el <Canvas> solo
 */
export function Dom3DViewer() {
  return (
    <div className={styles.viewer}>
      <Canvas camera={{ position: [6, 6, 10], fov: 50 }}>
        {/* Luces: sin ellas, los materiales se ven negros */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1} />

        {/* Caja de prueba: la quitaremos en la fase 2 */}
        <mesh>
          <boxGeometry args={[2, 1, 0.2]} />
          <meshStandardMaterial color="#2dd4bf" />
        </mesh>

        {/* Suelo de referencia para orientarse */}
        <gridHelper args={[20, 20, '#24302e', '#1b2321']} />

        {/* Ratón: arrastrar rota, rueda acerca, clic derecho desplaza */}
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}