import { useMemo, useState, type FormEvent } from 'react';
import clsx from 'clsx';
import { useInspectorStore } from '../../../store/useInspectorStore';
import {
  getElement, getBoxModel, applyStyle, removeStyle,
  restoreAllStyles, getModifiedProperties,
} from '../../../services/StyleService';
import { Button, Callout, TextInput } from '../../../components';
import styles from './StyleEditor.module.css';

export function StyleEditor() {
  const sourceDocument = useInspectorStore((state) => state.sourceDocument);
  const selectedId = useInspectorStore((state) => state.selectedId);
  const dom = useInspectorStore((state) => state.dom);
  const refreshDom = useInspectorStore((state) => state.refreshDom);
  const [error, setError] = useState<string | null>(null);

  const element = sourceDocument && selectedId ? getElement(sourceDocument, selectedId) : null;
  const modified = element ? getModifiedProperties(element) : [];

  // loadStyles(elementId): se vuelve a leer cuando cambia el elemento o el DOM (dom)
  const values = useMemo(
    () => (element ? getBoxModel(element, modified) : {}),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [element, dom],
  );

  if (!element) return null;

  function updateProperty(property: string, value: string) {
    const result = applyStyle(element!, property, value.trim());
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    refreshDom();   // volver a medir → el 3D se actualiza
  }

  function addProperty(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    updateProperty(String(form.get('property')).trim(), String(form.get('value')));
    event.currentTarget.reset();
  }

  function removeProperty(property: string) {
    removeStyle(element!, property);
    refreshDom();
  }

  function resetAllStyles() {
    restoreAllStyles();
    setError(null);
    refreshDom();
  }

  return (
    <section className={styles.editor}>
      <ul className={styles.list}>
        {Object.entries(values).map(([property, value]) => {
          const isModified = modified.includes(property);
          return (
            <li key={property} className={styles.row}>
              <span className={clsx(styles.property, isModified && styles.modified)}>
                {property}
              </span>
              <TextInput
                key={`${selectedId}-${value}`}   // al cambiar el valor real, se rellena de nuevo
                defaultValue={value}
                className={clsx(isModified && styles.modifiedInput)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') updateProperty(property, e.currentTarget.value);
                }}
                onBlur={(e) => {
                  if (e.currentTarget.value !== value) updateProperty(property, e.currentTarget.value);
                }}
              />
              {isModified && (
                <button
                  className={styles.undo}
                  onClick={() => removeProperty(property)}
                  aria-label={`Deshacer ${property}`}
                >
                  ×
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <form className={styles.add} onSubmit={addProperty}>
        <TextInput name="property" placeholder="propiedad" required />
        <TextInput name="value" placeholder="valor" required />
        <Button type="submit" variant="secondary">Añadir</Button>
      </form>

      {error && <Callout variant="error">{error}</Callout>}

      <Callout>Los cambios son temporales y no modifican tus archivos.</Callout>

      <Button variant="secondary" onClick={resetAllStyles}>
        Restablecer todo
      </Button>
    </section>
  );
}