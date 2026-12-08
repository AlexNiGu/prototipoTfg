import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { DomNode3D } from '../DomNode3D/DomNode3D';
import styles from './Dom3DViewer.module.css';

export function Dom3DViewer() {
  return (
    <div className={styles.viewer}>
      <Canvas camera={{ position: [6, 6, 10], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1} />

        {/* "body": grande, en el nivel 0 de profundidad */}
        <DomNode3D
          position={[0, 0, 0]}
          dimensions={[8, 5, 0.05]}
        />

        {/* "article.feature-card": más pequeño, un nivel por encima */}
        <DomNode3D
          position={[-1.5, 0.5, 0.6]}
          dimensions={[3, 2, 0.05]}
          selected
        />

        <gridHelper args={[20, 20, '#24302e', '#1b2321']} />
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}