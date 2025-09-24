import { useLocalSearchParams, Link } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { View, Text, ScrollView } from "react-native";
import { getJogoById } from "@/services/jogos";
import StatRow from "@/components/StatRow";

export default function JogoDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading } = useQuery({ queryKey: ["jogo", id], queryFn: () => getJogoById(Number(id)) });

  if (isLoading || !data) return <View className="flex-1 items-center justify-center"><Text>Carregando…</Text></View>;

  return (
    <ScrollView className="flex-1 bg-white dark:bg-black px-3 py-4">
      <Link href="/" className="text-brand-700 mb-3">← Voltar</Link>
      <Text className="text-2xl font-semibold text-black dark:text-white mb-2">{data.casa} vs {data.fora}</Text>
      <Text className="text-neutral-500 mb-4">{new Date(data.data).toLocaleString()}</Text>

      <View className="gap-2">
        <StatRow label="Campeonato" value={data.campeonato} />
        <StatRow label="Odds" value={JSON.stringify(data.odds_json)} />
        <StatRow label="Status" value={data.status} />
      </View>

      {data.estatisticas?.slice(0, 6).map((s: any, i: number) => (
        <StatRow key={i} label={s.k} value={String(s.v)} />
      ))}
    </ScrollView>
  );
}
