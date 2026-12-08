// src/layout/ElementTree/ElementTree.tsx
import { useInspectorStore } from '../../store/useInspectorStore';
import { TreeNode } from './TreeNode';
import styles from './ElementTree.module.css';


export function ElementTree() {
  const tree = useInspectorStore((state) => state.dom?.tree);

  return (
    <nav className={styles.tree} aria-label="Element tree">
      {tree && (
        <ul>
          <TreeNode node={tree} depth={0} />
        </ul>
      )}
    </nav>
  );
}