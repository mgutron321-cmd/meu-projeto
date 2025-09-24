import { create } from "zustand";

type Filtros = { periodo: "hoje" | "7d" | "30d"; casaFora?: "casa" | "fora" | "todos" };

type FiltroState = {
  filtros: Filtros;
  setFiltros: (f: Partial<Filtros>) => void;
};

export const useFiltros = create<FiltroState>((set) => ({
  filtros: { periodo: "hoje", casaFora: "todos" },
  setFiltros: (f) => set((s) => ({ filtros: { ...s.filtros, ...f } }))
}));
