import { View, Text, Pressable, ActivityIndicator } from "react-native";

export default function EmptyState({ title, subtitle, onRetry, loading }: { title: string; subtitle?: string; onRetry?: () => void; loading?: boolean }) {
  return (
    <View className="flex-1 items-center justify-center p-6">
      {loading ? <ActivityIndicator /> : null}
      <Text className="text-lg font-semibold mt-2">{title}</Text>
      {subtitle ? <Text className="text-neutral-500 mt-1 text-center">{subtitle}</Text> : null}
      {onRetry ? (
        <Pressable className="mt-3 px-4 py-2 bg-brand-500 rounded-xl" onPress={onRetry}>
          <Text className="text-white font-semibold">Tentar de novo</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
