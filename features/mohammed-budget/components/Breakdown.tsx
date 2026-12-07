import { Text, View } from "react-native";
import { categoryOf, formatMoney } from "@/lib/budget";

type Props = { items: { category: string; amount: number; share: number }[] };

export default function Breakdown({ items }: Props) {
  if (items.length < 2) return null;
  return (
    <View className="mb-6 rounded-2xl bg-white p-4">
      <Text className="mb-3 text-lg font-bold text-ink">Spending by category</Text>
      {items.map((b) => (
        <View key={b.category} className="mb-3">
          <View className="mb-1 flex-row justify-between">
            <Text className="text-sm font-semibold text-ink">{categoryOf(b.category).label}</Text>
            <Text className="text-sm text-gray-500">
              {formatMoney(b.amount)} · {Math.round(b.share * 100)}%
            </Text>
          </View>
          <View className="h-2 overflow-hidden rounded-full bg-ink/10">
            <View className="h-2 rounded-full bg-ink" style={{ width: `${b.share * 100}%` }} />
          </View>
        </View>
      ))}
    </View>
  );
}
