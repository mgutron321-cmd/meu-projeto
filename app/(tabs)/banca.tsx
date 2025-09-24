import React, { useMemo } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useBancaStore } from "../../src/store/banca";

export default function Banca() {
  const { saldo, roi, stakePresets, planoSemanal, setPlanoSemanal } = useBancaStore();

  const resumoStake = useMemo(
    () => stakePresets.map(s => `${s.label} (${s.percent}%)`).join(" • "),
    [stakePresets]
  );

  return (
    <View style={s.screen}>
      {/* Área “chat” dos bilhetes (vazia no MVP) */}
      <View style={s.chatArea}>
        <Text style={s.muted}>Seus bilhetes aparecerão aqui…</Text>
      </View>

      {/* Barra fixa inferior com saldo/ROI e botão abrir config */}
      <View style={s.footer}>
        <View style={{ flex: 1 }}>
          <Text style={s.saldo}>Banca: R$ {saldo.toFixed(2)}</Text>
          <Text style={s.meta}>ROI: {roi.toFixed(2)}%</Text>
          <Text style={s.meta}>Stakes: {resumoStake || "—"}</Text>
        </View>

        <TouchableOpacity
          style={s.btn}
          onPress={() => {
            // Exemplo: alterna dias distintos só pra ver mudança
            setPlanoSemanal({ diasDistintos: !planoSemanal.diasDistintos });
          }}
        >
          <Text style={s.btnTxt}>Configurar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const BG = "#0B1220";
const CARD = "#131C2E";
const TEXT = "#E8EEF9";
const MUTED = "#9AA4B2";
const NEON = "#39FF88";

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG },
  chatArea: { flex: 1, alignItems: "center", justifyContent: "center" },
  muted: { color: MUTED },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: CARD,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#1a253b",
  },
  saldo: { color: TEXT, fontWeight: "800" },
  meta: { color: MUTED, fontSize: 12, marginTop: 2 },
  btn: {
    backgroundColor: NEON,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnTxt: { color: "#0B1220", fontWeight: "900" },
});

