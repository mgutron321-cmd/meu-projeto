import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from "react-native";
import { router } from "expo-router";
import { useBanca } from "../src/store/banca";

const BG="#0B1220", CARD="#131C2E", TEXT="#E8EEF9", MUTED="#9AA4B2", NEON="#39FF88";

export default function Personalizacao() {
  const { presets, addPreset, removePreset } = useBanca();
  const [nome, setNome] = useState("");
  const [peso, setPeso] = useState("1");

  return (
    <View style={{flex:1, backgroundColor:BG}}>
      <View style={s.header}>
        <Text style={s.hTitle}>BetAnalytics — Criar estatística</Text>
        <TouchableOpacity onPress={() => router.back()}><Text style={{color:NEON, fontWeight:"900"}}>Voltar</Text></TouchableOpacity>
      </View>

      <View style={{padding:16}}>
        <View style={s.row}>
          <TextInput style={s.input} placeholder="Nome do preset" placeholderTextColor={MUTED} value={nome} onChangeText={setNome}/>
          <TextInput style={[s.input,{width:90}]} placeholder="Peso" placeholderTextColor={MUTED} value={peso} onChangeText={setPeso} keyboardType="number-pad"/>
          <TouchableOpacity
            style={s.btn}
            onPress={() => { if(!nome) return; addPreset({ id: Date.now().toString(), nome, peso: Number(peso)||1 }); setNome(""); setPeso("1"); }}
          >
            <Text style={{color:BG, fontWeight:"900"}}>Adicionar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          style={{marginTop:12}}
          data={presets}
          keyExtractor={(i) => i.id}
          renderItem={({item}) => (
            <View style={s.item}>
              <Text style={{color:TEXT, fontWeight:"800"}}>{item.nome}</Text>
              <View style={{flexDirection:"row", alignItems:"center", gap:10}}>
                <Text style={{color:MUTED}}>peso {item.peso}</Text>
                <TouchableOpacity onPress={() => removePreset(item.id)}><Text style={{color:"#ff6b6b"}}>remover</Text></TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={<Text style={{color:MUTED}}>Nenhum preset. Adicione acima.</Text>}
        />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header:{ height:56, flexDirection:"row", alignItems:"center", justifyContent:"space-between", paddingHorizontal:16, borderBottomColor:"#152038", borderBottomWidth:StyleSheet.hairlineWidth },
  hTitle:{ color:TEXT, fontWeight:"900" },
  row:{ flexDirection:"row", gap:8, alignItems:"center" },
  input:{ flex:1, backgroundColor:CARD, borderRadius:10, paddingHorizontal:10, color:TEXT, height:44 },
  btn:{ backgroundColor:NEON, height:44, borderRadius:10, alignItems:"center", justifyContent:"center", paddingHorizontal:14 },
  item:{ backgroundColor:CARD, borderRadius:12, padding:12, flexDirection:"row", alignItems:"center", justifyContent:"space-between", marginBottom:8 },
});
