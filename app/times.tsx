import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { getFixturesMock } from "../src/services/football.mock";
import { useFavs } from "../src/store/favs";

export default function Times() {
  const { data, isLoading, error } = useQuery({ queryKey: ["fixtures","teams"], queryFn: getFixturesMock, staleTime: 60_000 });
  const favs = useFavs();

  if (isLoading) return <Text style={s.loading}>Carregando…</Text>;
  if (error) return <Text style={s.err}>Erro…</Text>;

  const fixtures = data?.response ?? [];
  // extrai times únicos dos fixtures do mock (home e away)
  const byId = new Map<number, { id:number; name:string }>();
  for (const m of fixtures) {
    byId.set(m.teams.home.id, { id: m.teams.home.id, name: m.teams.home.name });
    byId.set(m.teams.away.id, { id: m.teams.away.id, name: m.teams.away.name });
  }
  const teams = Array.from(byId.values()).sort((a,b) => a.name.localeCompare(b.name, "pt-BR"));

  return (
    <FlatList
      style={{ backgroundColor:"#0B1220" }}
      contentContainerStyle={{ padding:16 }}
      data={teams}
      keyExtractor={(t) => String(t.id)}
      renderItem={({ item }) => {
        const isFav = favs.hasTeam(item.id);
        return (
          <TouchableOpacity style={s.card} onPress={() => favs.toggleTeam(item.id)}>
            <Text style={s.title}>{item.name}</Text>
            <Text style={{ color: isFav ? "#ffd166" : "#9aa4b2" }}>
              {isFav ? "★ Favorito" : "☆ Tocar para favoritar"}
            </Text>
          </TouchableOpacity>
        );
      }}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      ListFooterComponent={() => (
        <TouchableOpacity style={s.clearBtn} onPress={() => favs.clearTeams()}>
          <Text style={{ color:"#fff", fontWeight:"700" }}>Limpar times favoritos</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const s = StyleSheet.create({
  loading: { padding:16, color:"#fff", backgroundColor:"#0B1220", flex:1 },
  err: { padding:16, color:"#ff6b6b" },
  card: { backgroundColor:"#121A2B", padding:14, borderRadius:12 },
  title: { color:"#fff", fontWeight:"700", fontSize:16 },
  clearBtn: { marginTop:16, backgroundColor:"#232f4a", padding:12, borderRadius:10, alignItems:"center" },
});
