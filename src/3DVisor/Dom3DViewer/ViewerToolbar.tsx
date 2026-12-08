import { Button, Slider } from '../../components';
import { useInspectorStore } from '../../store/useInspectorStore';
import styles from './Dom3DViewer.module.css';

interface ViewerToolbarProps {
  onResetCamera: () => void;
}

export function ViewerToolbar({ onResetCamera }: ViewerToolbarProps) {
  const layerGap = useInspectorStore((state) => state.layerGap);
  const setLayerGap = useInspectorStore((state) => state.setLayerGap);

  return (
    <div className={styles.toolbar}>
      <Slider
        label="Explode"
        value={layerGap}
        min={0}
        max={2}
        step={0.1}
        onChange={setLayerGap}
      />
      <Button variant="secondary" onClick={onResetCamera}>
        Reset view
      </Button>
    </div>
  );
}