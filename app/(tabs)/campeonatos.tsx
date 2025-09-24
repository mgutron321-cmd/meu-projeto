import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Tourney = {
  id: string;
  title: string;
  type: "free" | "paid";
  prize: string;         // ex.: "R$ 200" ou "500 moedas"
  entry: string;         // ex.: "Grátis" ou "20 moedas"
  spots: string;         // ex.: "12/50"
  startsAt: string;      // ex.: "Hoje 20:00"
};

const MOCK: Tourney[] = [
  { id: "t1", title: "Cartola do Dia", type: "free", prize: "R$ 100 + 200 moedas", entry: "Grátis", spots: "18/50", startsAt: "Hoje 19:00" },
  { id: "t2", title: "Desafio Série A", type: "free", prize: "R$ 200", entry: "Grátis", spots: "7/30", startsAt: "Hoje 20:30" },
  { id: "t3", title: "Liga Ouro Europeia", type: "paid", prize: "R$ 500", entry: "20 moedas", spots: "4/25", startsAt: "Amanhã 15:00" },
  { id: "t4", title: "Copa Analytics", type: "paid", prize: "R$ 1000", entry: "50 moedas", spots: "2/20", startsAt: "Sáb 17:00" },
];

export default function Campeonatos() {
  const [tab, setTab] = useState<"free" | "paid">("free");
  const data = useMemo(() => MOCK.filter(t => t.type === tab), [tab]);

  return (
    <View style={s.screen}>
      {/* Header simples da página */}
      <View style={s.header}>
        <Text style={s.h1}>Campeonatos</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Segmento: Gratuitos / Pagos */}
      <View style={s.segmentWrap}>
        <SegmentButton label="Gratuitos" active={tab==="free"} onPress={() => setTab("free")} />
        <SegmentButton label="Pagos" active={tab==="paid"} onPress={() => setTab("paid")} />
      </View>

      {/* Lista */}
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {data.map(item => (
          <View key={item.id} style={s.card}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={s.title}>{item.title}</Text>
              <Badge text={item.type === "free" ? "Grátis" : "Pago"} tone={item.type === "free" ? "green" : "blue"} />
            </View>

            <View style={s.row}>
              <Ionicons name="trophy-outline" size={16} color="#39FF88" />
              <Text style={s.meta}>Prêmio: <Text style={s.metaStrong}>{item.prize}</Text></Text>
            </View>

            <View style={s.row}>
              <Ionicons name="ticket-outline" size={16} color="#C7D2FE" />
              <Text style={s.meta}>Entrada: <Text style={s.metaStrong}>{item.entry}</Text></Text>
            </View>

            <View style={s.row}>
              <Ionicons name="people-outline" size={16} color="#9AA4B2" />
              <Text style={s.meta}>Vagas: <Text style={s.metaStrong}>{item.spots}</Text></Text>
            </View>

            <View style={s.row}>
              <Ionicons name="time-outline" size={16} color="#9AA4B2" />
              <Text style={s.meta}>Início: <Text style={s.metaStrong}>{item.startsAt}</Text></Text>
            </View>

            <TouchableOpacity style={s.cta} onPress={() => {/* no-op por enquanto */}}>
              <Ionicons name="rocket-outline" size={18} color="#0B1220" />
              <Text style={s.ctaTxt}>Participar</Text>
            </TouchableOpacity>
          </View>
        ))}

        {data.length === 0 && (
          <View style={s.empty}>
            <Text style={s.emptyTxt}>Nenhum campeonato aqui…</Text>
            <Text style={s.emptySub}>Volte mais tarde 👀</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function SegmentButton({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={[s.segmentBtn, active && s.segmentActive]}>
      <Text style={[s.segmentTxt, active && s.segmentTxtActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

function Badge({ text, tone }: { text: string; tone: "green" | "blue" }) {
  const bg = tone === "green" ? "#0f1a13" : "#111a2b";
  const bd = tone === "green" ? "#1e4630" : "#203055";
  const color = tone === "green" ? "#39FF88" : "#9BB3FF";
  return (
    <View style={[s.badge, { backgroundColor: bg, borderColor: bd }]}>
      <Text style={{ color, fontWeight: "800", fontSize: 12 }}>{text}</Text>
    </View>
  );
}

const BG = "#0B1220";
const CARD = "#131C2E";
const INNER = "#1A2438";
const TXT = "#E8EEF9";
const MUTED = "#9AA4B2";
const NEON = "#39FF88";

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG },

  header: {
    height: 52,
    backgroundColor: CARD,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#1a253b",
  },
  h1: { color: TXT, fontWeight: "900", fontSize: 18 },

  segmentWrap: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    backgroundColor: BG,
  },
  segmentBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "#1a253b",
  },
  segmentActive: {
    backgroundColor: INNER,
    borderColor: "#2a3a5d",
  },
  segmentTxt: { color: MUTED, fontWeight: "700" },
  segmentTxtActive: { color: TXT },

  card: {
    backgroundColor: CARD,
    borderRadius: 14,
    padding: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: "#1a253b",
  },
  title: { color: TXT, fontWeight: "900", fontSize: 16 },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  meta: { color: MUTED },
  metaStrong: { color: TXT, fontWeight: "700" },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },

  cta: {
    marginTop: 8,
    backgroundColor: NEON,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  ctaTxt: { color: "#0B1220", fontWeight: "900" },

  empty: { padding: 24, alignItems: "center", gap: 6 },
  emptyTxt: { color: TXT, fontWeight: "800" },
  emptySub: { color: MUTED },
});

