import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet } from "react-native";

export default function Favoritos() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0B1220" }}>
      <View style={s.wrap}>
        <Text style={s.h1}>Favoritos</Text>
        <Text style={s.p}>Times/partidas marcadas aparecerão aqui.</Text>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, padding: 16 },
  h1: { color: "#fff", fontWeight: "800", fontSize: 22, marginBottom: 8 },
  p: { color: "#9aa4b2" },
});

