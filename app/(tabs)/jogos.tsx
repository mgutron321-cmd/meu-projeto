import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

/** ===== Mock simples p/ layout ===== */
type Match = {
  id: string;
  time: string;
  home: string;
  away: string;
  presets: Array<
    | "football-outline"
    | "flag-outline"
    | "shield-outline"
    | "trending-up-outline"
    | "flash-outline"
    | "radio-outline"      // <- ADICIONE
    | "pause-outline"      // <- ADICIONE
  >;
};

type League = {
  id: string;
  flag: string;
  name: string;
  matches: Match[];
};

const MOCK: League[] = [
  {
    id: "br1",
    flag: "🇧🇷",
    name: "BRASIL – SÉRIE A",
    matches: [
      {
        id: "1",
        time: "20:00",
        home: "Corinthians",
        away: "Palmeiras",
        presets: ["football-outline", "flag-outline", "shield-outline", "trending-up-outline"],
      },
    ],
  },
  {
    id: "es1",
    flag: "🇪🇸",
    name: "ESPANHA – LA LIGA",
    matches: [
      {
        id: "2",
        time: "17:00",
        home: "Real Madrid",
        away: "Barcelona",
        presets: ["radio-outline", "pause-outline"], // só p/ variar, ícones não usados contam como “outros”
      },
    ],
  },
  {
    id: "it1",
    flag: "🇮🇹",
    name: "ITÁLIA – SERIE A",
    matches: [
      {
        id: "3",
        time: "16:00",
        home: "Milan",
        away: "Napoli",
        presets: ["football-outline", "flag-outline", "trending-up-outline", "flash-outline", "shield-outline"],
      },
      {
        id: "4",
        time: "18:45",
        home: "Inter",
        away: "Roma",
        presets: ["shield-outline"],
      },
    ],
  },
];

/** ===== Componente ===== */
export default function Jogos() {
  const leagues = useMemo(() => MOCK, []);

  return (
    <View style={s.screen}>
      {/* HEADER FIXO */}
      <View style={s.header}>
        <TouchableOpacity
          accessible accessibilityLabel="Ir para Home"
          onPress={() => router.replace("/")}
          style={s.hIconBtn}
        >
          <Ionicons name="home-outline" size={22} color="#39FF88" />
        </TouchableOpacity>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity style={s.livePill}>
            <View style={s.dot} />
            <Text style={s.liveTxt}>LIVE</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.hIconBtn}>
            <Ionicons name="calendar-outline" size={20} color="#C7D2FE" />
          </TouchableOpacity>
          <TouchableOpacity style={s.hIconBtn}>
            <Ionicons name="search-outline" size={20} color="#C7D2FE" />
          </TouchableOpacity>
        </View>
      </View>

      {/* LISTA */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 24 }}
        style={{ flex: 1 }}
      >
        {leagues.map((lg) => (
          <View key={lg.id} style={s.leagueBlock}>
            <Text style={s.leagueTitle}>
              <Text style={{ fontSize: 18 }}>{lg.flag} </Text>
              {lg.name}
            </Text>

            {lg.matches.map((m) => (
              <TouchableOpacity
  key={m.id}
  style={s.matchCard}
  onPress={() =>
    router.push({
      pathname: "/match/[id]",
      params: {
        id: m.id,
        home: m.home,
        away: m.away,
        time: m.time,
      },
    })
  }
>

                <Text style={s.kickoff}>{m.time}</Text>

                <View style={{ flex: 1 }}>
                  <Text style={s.teamHome}>{m.home}</Text>
                  <Text style={s.teamAway}>{m.away}</Text>
                </View>

                {/* Ícones de presets (máx 3) + contador extra */}
                <View style={s.presetRow}>
                  {m.presets.slice(0, 3).map((icon, i) => (
                    <View key={m.id + i} style={s.presetIcon}>
                      <Ionicons name={icon as any} size={16} color="#39FF88" />
                    </View>
                  ))}
                  {m.presets.length > 3 && (
                    <View style={s.moreBadge}>
                      <Text style={s.moreTxt}>+{m.presets.length - 3}</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

/** ===== Estilos ===== */
const BG = "#0B1220";
const CARD = "#131C2E";
const CARD_INNER = "#1A2438";
const TEXT = "#E8EEF9";
const MUTED = "#9AA4B2";
const NEON = "#39FF88"; // verde neon

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG },

  // header
  header: {
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 14,
    backgroundColor: BG,
    borderBottomColor: "#152038",
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  hIconBtn: {
    height: 34,
    width: 34,
    borderRadius: 10,
    backgroundColor: CARD,
    alignItems: "center",
    justifyContent: "center",
  },
  livePill: {
    backgroundColor: "#11291b",
    borderRadius: 999,
    paddingHorizontal: 12,
    height: 34,
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
    borderWidth: 1,
    borderColor: "#1e4630",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: NEON,
  },
  liveTxt: { color: NEON, fontWeight: "800", letterSpacing: 0.5 },

  // league
  leagueBlock: {
    marginTop: 16,
    marginHorizontal: 14,
    backgroundColor: CARD,
    borderRadius: 16,
    padding: 10,
    gap: 10,
  },
  leagueTitle: {
    color: TEXT,
    fontWeight: "900",
    letterSpacing: 0.4,
    marginLeft: 4,
  },

  // match
  matchCard: {
    backgroundColor: CARD_INNER,
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  kickoff: { color: TEXT, fontWeight: "800", width: 54 },
  teamHome: { color: TEXT, fontWeight: "800" },
  teamAway: { color: MUTED, marginTop: 2 },
  presetRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  presetIcon: {
    height: 28,
    width: 28,
    borderRadius: 8,
    backgroundColor: "#0f1a13",
    borderWidth: 1,
    borderColor: "#1e4630",
    alignItems: "center",
    justifyContent: "center",
  },
  moreBadge: {
    height: 28,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "#0f1a13",
    borderWidth: 1,
    borderColor: "#1e4630",
    alignItems: "center",
    justifyContent: "center",
  },
  moreTxt: { color: NEON, fontWeight: "800" },
});
