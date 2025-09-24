import { View, Text } from "react-native";

export default function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between py-2 border-b border-neutral-100 dark:border-neutral-800">
      <Text className="text-neutral-600 dark:text-neutral-300">{label}</Text>
      <Text className="text-black dark:text-white font-medium">{value}</Text>
    </View>
  );
}
