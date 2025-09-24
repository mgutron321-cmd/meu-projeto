import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Mode = "tabs" | "swipe";

type SettingsState = {
  navMode: Mode;
  setNavMode: (m: Mode) => void;
  loaded: boolean;
};

const KEY = "settings.navMode";

export const useSettings = create<SettingsState>((set) => ({
  navMode: "tabs",
  loaded: true,
  setNavMode: (m) => {
    set({ navMode: m });
    AsyncStorage.setItem(KEY, m).catch(() => {});
  },
}));
