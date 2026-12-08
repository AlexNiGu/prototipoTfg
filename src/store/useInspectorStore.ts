import { create } from 'zustand';
import type { ExtractedDom } from '../services/DomService';

export const DEFAULT_LAYER_GAP = 0.6;

interface InspectorState {
  dom: ExtractedDom | null;
  selectedId: string | null;
  layerGap: number;                       // ← nuevo

  setDom: (dom: ExtractedDom) => void;
  selectNode: (id: string | null) => void;
  setLayerGap: (gap: number) => void;     // ← nuevo
}

export const useInspectorStore = create<InspectorState>()((set) => ({
  dom: null,
  selectedId: null,
  layerGap: DEFAULT_LAYER_GAP,

  setDom: (dom) => set({ dom, selectedId: null }),
  selectNode: (id) => set({ selectedId: id }),
  setLayerGap: (gap) => set({ layerGap: gap }),
}));