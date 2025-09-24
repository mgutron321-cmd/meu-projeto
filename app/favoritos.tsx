

import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useFavs } from "../src/store/favs";
import { useQuery } from "@tanstack/react-query";
import { getFixturesMock, type Fixture } from "../src/services/football.mock";
import { router } from "expo-router";

export default function Favoritos() {
  const { favIds, clear } = useFavs();
  const { data, isLoading, error } = useQuery({
    queryKey: ["fixtures"],
    queryFn: getFixturesMock,
    staleTime: 60_000,
  });

  if (isLoading) return <Text style={s.loading}>Carregando…</Text>;
  if (error) return <Text style={s.err}>Erro…</Text>;

  const all = data?.response ?? [];
  const rows = all.filter((m) => favIds.includes(m.fixture.id));

  if (rows.length === 0) {
    return (
      <View style={s.empty}>
        <Text style={s.emptyTxt}>Nenhum favorito ainda ⭐</Text>
        <Text style={s.meta}>Abra um jogo e toque na estrela para favoritar.</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={s.list}
      data={rows}
      keyExtractor={(it) => String(it.fixture.id)}
      renderItem={({ item }) => <FavRow item={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      ListFooterComponent={() => (
        <TouchableOpacity style={s.clearBtn} onPress={clear}>
          <Text style={{ color: "#fff", fontWeight: "700" }}>Limpar favoritos</Text>
        </TouchableOpacity>
      )}
    />
  );
}

function FavRow({ item }: { item: Fixture }) {
  return (
    <TouchableOpacity style={s.card} onPress={() => router.push(`/match/${item.fixture.id}`)}>
      <Text style={s.title}>{item.teams.home.name} x {item.teams.away.name}</Text>
      <Text style={s.meta}>{new Date(item.fixture.date).toLocaleString()}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  list: { padding: 16, backgroundColor: "#0B1220", flexGrow: 1 },
  loading: { padding: 16, fontSize: 18, color: "#fff", backgroundColor: "#0B1220", flex: 1 },
  err: { padding: 16, color: "#ff6b6b" },
  empty: { flex: 1, backgroundColor: "#0B1220", alignItems: "center", justifyContent: "center", gap: 6 },
  emptyTxt: { color: "#fff", fontSize: 18, fontWeight: "700" },
  meta: { color: "#9aa4b2" },
  card: { backgroundColor: "#121A2B", padding: 14, borderRadius: 12 },
  title: { color: "#fff", fontWeight: "700", fontSize: 16 },
  clearBtn: { marginTop: 16, backgroundColor: "#232f4a", padding: 12, borderRadius: 10, alignItems: "center" },
});
