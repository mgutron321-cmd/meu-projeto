import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const W = Dimensions.get("window").width;
const H_PADDING = 16;
const CARD_GAP = 16;

// largura de card pra carrossel (dois cards visíveis com gap)
const CAROUSEL_CARD_W = W - H_PADDING * 2 - 14; // ocupa a largura útil

export default function Home() {
  return (
    <View style={s.wrap}>
      <ScrollView
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header fixo do app */}
        <View style={s.header}>
          <View style={s.brand}>
            <View style={s.brandIcon}>
              <Ionicons name="trending-up-outline" size={16} color="#22FF9B" />
            </View>
            <Text style={s.logoTxt}><Text style={{color:"#C8FFD8"}}>BET</Text>ALYTICS</Text>
          </View>

          <TouchableOpacity style={s.cta} onPress={() => router.push("/personalizacao")}>
            <Ionicons name="add" size={18} color="#0B1220" />
            <Text style={s.ctaTxt}>CRIAR ANÁLISE</Text>
          </TouchableOpacity>
        </View>

        {/* Próximos jogos */}
        <Text style={s.sectionTitle}>PRÓXIMOS JOGOS</Text>

        {/* Linha 1: jogo + alerta */}
        <View style={s.row}>
          <View style={[s.gameCard, s.flex1]}>
            <View style={s.gameRow}>
              <View style={s.teamBadge} />
              <Text style={s.kickoff}>14:30</Text>
              <View style={s.teamBadge} />
            </View>
            <View style={s.vsRow}>
              <Text style={s.teamName}>Liverpool</Text>
              <Text style={s.vs}>vs</Text>
              <Text style={s.teamName}>Chelsea</Text>
            </View>
          </View>

          <View style={[s.alertCard, s.flex1]}>
            <Text style={s.alertLabel}>ALERTAS</Text>
            <Text style={s.alertMain}>OVER 2,5</Text>
            <Text style={s.alertSub}>Confiança 34%</Text>
          </View>
        </View>

        {/* Linha 2: outro jogo (preenche) + placeholder */}
        <View style={s.row}>
          <View style={[s.gameCard, s.flex1]}>
            <View style={s.gameRow}>
              <View style={s.teamBadge} />
              <Text style={s.kickoff}>14:30</Text>
              <View style={s.teamBadge} />
            </View>
            <View style={s.vsRow}>
              <Text style={s.teamName}>Milan</Text>
              <Text style={s.vs}>vs</Text>
              <Text style={s.teamName}>Napoli</Text>
            </View>
          </View>

          <View style={[s.placeholder, s.flex1]} />
        </View>

        {/* Grid 2x2 de métricas */}
        <View style={s.metricsGrid}>
          <Metric
            title="MÉDIA DE GOLS"
            value="2,9"
            sub="por jogo"
          />
          <Metric
            title="ATAQUE EFICAZ"
            value="58%"
            sub="Conversão de chutes"
          />
          <Metric
            title="DEFESA SÓLIDA"
            value="0,6"
            sub="Sofre gols por jogo"
          />
          <Metric
            title="STATUS TITULARES"
            value="83%"
            sub="Prováveis em campo"
          />
        </View>

        {/* Espaço pro FAB não cobrir conteúdo */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* FAB para ir pras abas (abre em Jogos) */}
      <TouchableOpacity style={s.fab} onPress={() => router.replace("/(tabs)/jogos")}>
        <Ionicons name="chevron-forward" size={22} color="#0B1220" />
        <Ionicons name="chevron-forward" size={22} color="#0B1220" />
      </TouchableOpacity>
    </View>
  );
}

function Metric({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <View style={s.metricCard}>
      <Text style={s.metricTitle}>{title}</Text>
      <View style={{ flexDirection: "row", alignItems: "flex-end", marginTop: 8 }}>
        <Text style={s.metricValue}>{value}</Text>
        <Text style={s.metricSub}>  {sub}</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: "#0B1220" },
  content: { paddingHorizontal: H_PADDING, paddingTop: 8 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
    paddingBottom: 12,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 8 },
  brandIcon: {
    width: 28, height: 28, borderRadius: 6,
    borderWidth: 1, borderColor: "#22FF9B33",
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#101a2b",
  },
  logoTxt: { color: "#22FF9B", fontWeight: "900", fontSize: 22, letterSpacing: 0.5 },

  cta: {
    backgroundColor: "#22FF9B",
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  ctaTxt: { color: "#0B1220", fontWeight: "800" },

  sectionTitle: { color: "#7AA09A", marginTop: 8, marginBottom: 10, fontWeight: "800", letterSpacing: 1 },

  row: { flexDirection: "row", gap: CARD_GAP, marginBottom: CARD_GAP },

  flex1: { flex: 1 },

  gameCard: {
    backgroundColor: "#111a29",
    borderRadius: 16,
    padding: 14,
  },
  gameRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  teamBadge: { width: 36, height: 36, borderRadius: 8, backgroundColor: "#2a3a50" },
  kickoff: { color: "#d8e0ff", fontWeight: "800", fontSize: 16 },
  vsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 10, alignItems: "center" },
  teamName: { color: "#c9d3e7", fontWeight: "700" },
  vs: { color: "#5f6b85", fontWeight: "800" },

  alertCard: {
    backgroundColor: "#133824",
    borderRadius: 16,
    padding: 14,
    justifyContent: "center",
  },
  alertLabel: { color: "#8AE6B5", fontWeight: "800", marginBottom: 6, letterSpacing: 1 },
  alertMain: { color: "#22FF9B", fontSize: 22, fontWeight: "900" },
  alertSub: { color: "#a9d9c4", marginTop: 6 },

  placeholder: {
    backgroundColor: "#0f1827",
    opacity: 0.4,
    borderRadius: 16,
  },

  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: CARD_GAP,
  },
  metricCard: {
    width: (W - H_PADDING * 2 - CARD_GAP) / 2, // 2 colunas com gap
    backgroundColor: "#111a29",
    borderRadius: 16,
    padding: 14,
  },
  metricTitle: { color: "#8AE6B5", fontWeight: "800", letterSpacing: 0.5 },
  metricValue: { color: "#22FF9B", fontWeight: "900", fontSize: 32, lineHeight: 34 },
  metricSub: { color: "#c9d3e7", marginBottom: 2 },

  fab: {
    position: "absolute",
    right: 16,
    bottom: 22,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#22FF9B",
    alignItems: "center",
    justifyContent: "center",
    gap: -10,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
});
