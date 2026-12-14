import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useInspectorStore } from "../../store/useInspectorStore";
import type { DomElementData } from "../../services/types";
import styles from "./ElementTree.module.css";

interface TreeNodeProps {
  node: DomElementData;
  depth: number;
}

export function TreeNode({ node, depth }: TreeNodeProps) {
  const [isOpen, setIsOpen] = useState(true);
  const rowRef = useRef<HTMLDivElement>(null);

  // Cada nodo solo se suscribe a "¿estoy seleccionado?" y "¿estoy modificado?"
  const isSelected = useInspectorStore((state) => state.selectedId === node.id);
  const isModified = useInspectorStore((state) => state.modifiedIds.includes(node.id));
  const selectNode = useInspectorStore((state) => state.selectNode);

  const hasChildren = node.children.length > 0;
  const firstClass = node.className?.split(" ")[0];

  // Si se selecciona desde el 3D, hacer scroll hasta esta fila
  useEffect(() => {
    if (isSelected) rowRef.current?.scrollIntoView({ block: "nearest" });
  }, [isSelected]);

  return (
    <li>
      <div
        ref={rowRef}
        className={clsx(styles.row, isSelected && styles.selected, isModified && styles.modified)}
        style={{ paddingLeft: `calc(${depth} * var(--space-3))` }}
        onClick={() => selectNode(node.id)}
      >
        {hasChildren ? (
          <button
            className={styles.toggle}
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}
          >
            {isOpen ? "▾" : "▸"}
          </button>
        ) : (
          <span className={styles.toggle} />
        )}
        <span className={styles.tag}>{node.tag}</span>
        {firstClass && <span className={styles.className}>.{firstClass}</span>}
        {isModified && <span className={styles.modifiedDot} title="Estilos modificados" />}
      </div>

      {hasChildren && isOpen && (
        <ul>
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}
