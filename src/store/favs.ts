import { create } from "zustand";

type FavState = {
  // Partidas favoritas
  favIds: number[];
  toggle: (id: number) => void;
  has: (id: number) => boolean;
  clear: () => void;

  // Times favoritos
  favTeamIds: number[];
  toggleTeam: (teamId: number) => void;
  hasTeam: (teamId: number) => boolean;
  clearTeams: () => void;

  // NOVO: Partidas acompanhadas (sino)
  watchedIds: number[];
  toggleWatch: (id: number) => void;
  isWatched: (id: number) => boolean;
  clearWatched: () => void;
};

export const useFavs = create<FavState>((set, get) => ({
  // favoritos (partidas)
  favIds: [],
  toggle: (id) => {
    const { favIds } = get();
    set({ favIds: favIds.includes(id) ? favIds.filter(x => x !== id) : [...favIds, id] });
  },
  has: (id) => get().favIds.includes(id),
  clear: () => set({ favIds: [] }),

  // times favoritos
  favTeamIds: [],
  toggleTeam: (teamId) => {
    const { favTeamIds } = get();
    set({ favTeamIds: favTeamIds.includes(teamId) ? favTeamIds.filter(x => x !== teamId) : [...favTeamIds, teamId] });
  },
  hasTeam: (teamId) => get().favTeamIds.includes(teamId),
  clearTeams: () => set({ favTeamIds: [] }),

  // acompanhados (sino)
  watchedIds: [],
  toggleWatch: (id) => {
    const { watchedIds } = get();
    set({ watchedIds: watchedIds.includes(id) ? watchedIds.filter(x => x !== id) : [...watchedIds, id] });
  },
  isWatched: (id) => get().watchedIds.includes(id),
  clearWatched: () => set({ watchedIds: [] }),
}));
