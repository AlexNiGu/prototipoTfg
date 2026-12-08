import { create } from 'zustand';
import type { ExtractedDom } from '../services/DomService';

interface InspectorState {
  // Datos
  dom: ExtractedDom | null;     // árbol + tamaño de la página cargada
  selectedId: string | null;    // id (selector) del elemento seleccionado

  // Acciones
  setDom: (dom: ExtractedDom) => void;
  selectNode: (id: string | null) => void;
}

export const useInspectorStore = create<InspectorState>()((set) => ({
  dom: null,
  selectedId: null,

  // Al cargar otra página se borra la selección (H01)
  setDom: (dom) => set({ dom, selectedId: null }),

  selectNode: (id) => set({ selectedId: id }),
}));