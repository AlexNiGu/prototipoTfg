import { useInspectorStore } from "../../store/useInspectorStore";
import { findNode } from "../../utilities/findNode";
import { StyleEditor } from "./StyleEditor/StyleEditor";
import { Title, Text } from "../../components";
import styles from "./Inspector.module.css";

export function Inspector() {
  const selected = useInspectorStore((state) =>
    state.dom && state.selectedId
      ? findNode(state.dom.tree, state.selectedId)
      : null,
  );

  return (
    <aside className={styles.inspector}>
      <Title level={3}>Inspector</Title>

      {selected ? (
        <>
          <Text mono>
            {selected.tag}
            {selected.className &&
              `.${selected.className.split(" ").join(".")}`}
          </Text>
          <Text muted mono>
            {Math.round(selected.rect.width)} ×{" "}
            {Math.round(selected.rect.height)} px
          </Text>
          <StyleEditor />
        </>
      ) : (
        <Text muted>Selecciona un elemento</Text>
      )}
    </aside>
  );
}
