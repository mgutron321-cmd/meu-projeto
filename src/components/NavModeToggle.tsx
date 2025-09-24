import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useSettings } from "../store/settings";

export default function NavModeToggle() {
  const { navMode, setNavMode } = useSettings();
  const next = navMode === "tabs" ? "swipe" : "tabs";

  return (
    <TouchableOpacity onPress={() => setNavMode(next)} style={s.fab}>
      <Text style={s.txt}>{navMode === "tabs" ? ">>" : "<<"}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 16,
    bottom: 100,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1e2a44",
    alignItems: "center",
    justifyContent: "center",
  },
  txt: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
