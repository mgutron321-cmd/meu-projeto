import { Link } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { View, Text, FlatList, Pressable } from "react-native";
import { getJogos } from "@/services/jogos";
import CardJogo from "@/components/CardJogo";
import EmptyState from "@/components/EmptyState";

export default function Home() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["jogos"],
    queryFn: () => getJogos({ limit: 50 })
  });

  if (isLoading) return <EmptyState title="Carregando jogos" subtitle="puxando estatísticas..." loading />;
  if (isError) return <EmptyState title="Falha ao carregar" subtitle="toque para tentar novamente" onRetry={refetch} />;

  return (
    <View className="flex-1 bg-white dark:bg-black px-3 py-4">
      <Text className="text-xl font-semibold mb-3 text-black dark:text-white">Jogos de hoje</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Link href={`/(public)/jogo/${item.id}`} asChild>
            <Pressable>
              <CardJogo jogo={item} />
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={<EmptyState title="Nada por aqui" subtitle="ajuste os filtros" />}
      />
    </View>
  );
}
