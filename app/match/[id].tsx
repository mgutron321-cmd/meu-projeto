import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getFixturesMock } from "../../src/services/football.mock";

const BG = "#0B1220", CARD="#131C2E", TEXT="#E8EEF9", MUTED="#9AA4B2", NEON="#39FF88";

export default function MatchDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const data = getFixturesMock(); // se for async no seu mock, adapte p/ state/useEffect
  const match = data.response.find((m:any) => String(m.fixture.id) === String(id));

  if (!match) {
    return (
      <View style={[s.wrap, {alignItems:"center", justifyContent:"center"}]}>
        <Text style={{color:TEXT}}>Jogo não encontrado.</Text>
        <TouchableOpacity onPress={() => router.back()} style={[s.btn,{marginTop:12}]}>
          <Text style={{color:BG, fontWeight:"900"}}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={s.wrap}>
      {/* header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.hBtn}>
          <Ionicons name="chevron-back" size={22} color={NEON} />
        </TouchableOpacity>
        <Text style={s.hTitle}>Detalhes do jogo</Text>
        <View style={{width:34}} />
      </View>

      <ScrollView contentContainerStyle={{padding:16}}>
        <View style={s.card}>
          <Text style={s.title}>{match.teams.home.name} x {match.teams.away.name}</Text>
          <Text style={s.meta}>
            {match.league.name} • {new Date(match.fixture.date).toLocaleString()}
          </Text>
        </View>

        <View style={[s.card,{marginTop:12}]}>
          <Text style={s.boxTitle}>Presets que bateram</Text>
          <View style={{flexDirection:"row", flexWrap:"wrap", gap:8, marginTop:8}}>
            {(match.presets ?? ["⚽ Forma", "🛡️ Defesa", "📈 Tendência"]).map((p:string, idx:number) => (
              <View key={idx} style={s.tag}><Text style={s.tagTxt}>{p}</Text></View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[s.btn,{marginTop:16}]}
          onPress={() => router.push("/(tabs)/banca")}
        >
          <Text style={{color:BG, fontWeight:"900"}}>Criar bilhete com este jogo</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  wrap:{ flex:1, backgroundColor:BG },
  header:{
    height:56, flexDirection:"row", alignItems:"center", justifyContent:"space-between",
    paddingHorizontal:12, borderBottomColor:"#152038", borderBottomWidth:StyleSheet.hairlineWidth
  },
  hBtn:{ height:34, width:34, borderRadius:10, backgroundColor:CARD, alignItems:"center", justifyContent:"center" },
  hTitle:{ color:TEXT, fontWeight:"900" },
  card:{ backgroundColor:CARD, borderRadius:16, padding:12 },
  title:{ color:TEXT, fontWeight:"900", fontSize:16 },
  meta:{ color:MUTED, marginTop:4 },
  boxTitle:{ color:TEXT, fontWeight:"800" },
  tag:{ backgroundColor:"#11291b", borderColor:"#1e4630", borderWidth:1, borderRadius:8, paddingHorizontal:10, height:28, alignItems:"center", justifyContent:"center" },
  tagTxt:{ color:NEON, fontWeight:"800" },
  btn:{ backgroundColor:NEON, height:48, borderRadius:12, alignItems:"center", justifyContent:"center" },
});
