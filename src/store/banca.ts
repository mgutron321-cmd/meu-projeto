import { create } from "zustand";

type StakePreset = {
  id: string;
  label: string;
  percent: number; // % da banca
};

type PlanoSemanal = {
  orcamento: number;   // R$ para a semana
  entradasPorSemana: number; // número de entradas
  diasDistintos: boolean; // entradas em dias diferentes
};

type BancaState = {
  saldo: number;         // saldo atual da banca
  roi: number;           // ROI acumulado (%)
  stakePresets: StakePreset[];
  planoSemanal: PlanoSemanal;

  // ações
  setSaldo: (v: number) => void;
  setROI: (v: number) => void;
  setPlanoSemanal: (p: Partial<PlanoSemanal>) => void;
  addStakePreset: (p: StakePreset) => void;
  removeStakePreset: (id: string) => void;
};

export const useBancaStore = create<BancaState>((set) => ({
  saldo: 1000,
  roi: 0,
  stakePresets: [
    { id: "flat1", label: "Flat 1%", percent: 1 },
    { id: "flat2", label: "Flat 2%", percent: 2 },
  ],
  planoSemanal: {
    orcamento: 500,
    entradasPorSemana: 3,
    diasDistintos: true,
  },

  setSaldo: (v) => set({ saldo: v }),
  setROI: (v) => set({ roi: v }),
  setPlanoSemanal: (p) =>
    set((s) => ({ planoSemanal: { ...s.planoSemanal, ...p } })),
  addStakePreset: (p) =>
    set((s) => ({ stakePresets: [...s.stakePresets, p] })),
  removeStakePreset: (id) =>
    set((s) => ({ stakePresets: s.stakePresets.filter((x) => x.id !== id) })),
}));

