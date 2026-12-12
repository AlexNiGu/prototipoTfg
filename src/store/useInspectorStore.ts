// src/store/useInspectorStore.ts
import { create } from "zustand";
import { extractDom, type ExtractedDom } from "../services/DomService";
import { clearHistory } from "../services/StyleService";

export const DEFAULT_LAYER_GAP = 0.6;

interface InspectorState {
  sourceDocument: Document | null; // ← nuevo: el document del iframe
  dom: ExtractedDom | null;
  selectedId: string | null;
  layerGap: number;

  setSource: (document: Document) => void; // ← sustituye a setDom
  refreshDom: () => void; // ← nuevo
  selectNode: (id: string | null) => void;
  setLayerGap: (gap: number) => void;
}

export const useInspectorStore = create<InspectorState>()((set, get) => ({
  sourceDocument: null,
  dom: null,
  selectedId: null,
  layerGap: DEFAULT_LAYER_GAP,

  // Página nueva: se mide, se borra la selección y el historial de estilos
  setSource: (document) => {
    clearHistory();
    set({
      sourceDocument: document,
      dom: extractDom(document),
      selectedId: null,
    });
  },

  // Misma página, layout cambiado: se vuelve a medir y se mantiene la selección
  refreshDom: () => {
    const document = get().sourceDocument;
    if (document) set({ dom: extractDom(document) });
  },

  selectNode: (id) => set({ selectedId: id }),
  setLayerGap: (gap) => set({ layerGap: gap }),
}));
