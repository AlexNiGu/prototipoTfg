import { create } from "zustand";
import { extractDom, type ExtractedDom } from "../services/DomService";
import { clearHistory, getModifiedIds } from "../services/StyleService";

export const DEFAULT_LAYER_GAP = 0.6;

interface InspectorState {
  sourceDocument: Document | null; // el document del iframe
  dom: ExtractedDom | null;
  selectedId: string | null;
  layerGap: number;
  modifiedIds: string[]; // elementos con estilos modificados

  setSource: (document: Document) => void;
  refreshDom: () => void;
  selectNode: (id: string | null) => void;
  setLayerGap: (gap: number) => void;
}

export const useInspectorStore = create<InspectorState>()((set, get) => ({
  sourceDocument: null,
  dom: null,
  selectedId: null,
  layerGap: DEFAULT_LAYER_GAP,
  modifiedIds: [],

  // Página nueva: se mide, se borra la selección y el historial de estilos
  setSource: (document) => {
    clearHistory();
    set({
      sourceDocument: document,
      dom: extractDom(document),
      selectedId: null,
      modifiedIds: [],
    });
  },

  // Misma página, layout cambiado: se vuelve a medir, se mantiene la selección
  // y se actualiza la lista de elementos modificados
  refreshDom: () => {
    const document = get().sourceDocument;
    if (document) set({ dom: extractDom(document), modifiedIds: getModifiedIds() });
  },

  selectNode: (id) => set({ selectedId: id }),
  setLayerGap: (gap) => set({ layerGap: gap }),
}));
