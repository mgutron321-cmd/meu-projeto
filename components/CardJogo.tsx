import { View, Text } from "react-native";

export default function CardJogo({ jogo }: { jogo: any }) {
  return (
    <View className="mb-3 p-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
      <Text className="text-neutral-600 text-xs mb-1">{jogo.campeonato}</Text>
      <Text className="text-black dark:text-white text-lg font-semibold">{jogo.casa} vs {jogo.fora}</Text>
      <Text className="text-neutral-500 mt-1">{new Date(jogo.data).toLocaleString()}</Text>
    </View>
  );
}
