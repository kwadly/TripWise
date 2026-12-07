import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatMoney } from "@/lib/budget";

type Props = {
  total: number;
  budget: number | null;
  remaining: number | null;
  overBudget: boolean;
  onEditBudget: () => void;
};

export default function BudgetSummary({ total, budget, remaining, overBudget, onEditBudget }: Props) {
  const progress = budget ? Math.min(total / budget, 1) : 0;
  return (
    <View className="bg-ink px-4 pb-8 pt-4">
      <Text className="text-center text-sm font-semibold text-white/70">Spent so far</Text>
      <Text adjustsFontSizeToFit numberOfLines={1} className="mt-1 text-center text-5xl font-bold text-white">
        {formatMoney(total)}
      </Text>

      {budget == null ? (
        <Pressable onPress={onEditBudget} className="mt-4 items-center rounded-2xl border border-dashed border-white/40 px-4 py-3 active:opacity-70">
          <View className="flex-row items-center">
            <Ionicons name="add-circle-outline" size={18} color="#ffffff" />
            <Text className="ml-2 text-base font-bold text-white">Set a trip budget</Text>
          </View>
          <Text className="mt-1 text-xs text-white/60">See how much you have left as you spend</Text>
        </Pressable>
      ) : (
        <Pressable accessibilityLabel="Edit budget" onPress={onEditBudget} className="mt-4 rounded-2xl bg-white/10 px-4 py-3 active:opacity-70">
          <View className="flex-row items-center justify-between">
            <Text className={`text-base font-bold ${overBudget ? "text-red-300" : "text-white"}`}>
              {overBudget ? `${formatMoney(-remaining!)} over budget` : `${formatMoney(remaining!)} left`}
            </Text>
            <View className="flex-row items-center">
              <Text className="text-sm text-white/70">of {formatMoney(budget)}</Text>
              <Ionicons name="pencil" size={14} color="#ffffff" style={{ marginLeft: 6, opacity: 0.7 }} />
            </View>
          </View>
          <View className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
            <View className={`h-2 rounded-full ${overBudget ? "bg-red-400" : "bg-pin"}`} style={{ width: `${progress * 100}%` }} />
          </View>
        </Pressable>
      )}
    </View>
  );
}
