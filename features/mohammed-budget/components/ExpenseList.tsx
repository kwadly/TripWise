import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import StateView from "@/components/ui/StateView";
import { categoryOf, formatMoney } from "@/lib/budget";
import { formatShort } from "@/lib/dates";
import type { Expense } from "@/lib/types";

type Props = {
  expenses: Expense[];
  loading: boolean;
  error: unknown;
  onRetry: () => void;
  sort: "date" | "amount";
  onToggleSort: () => void;
  onOpen: (id: string) => void;
  header?: React.ReactNode;
};

export default function ExpenseList({ expenses, loading, error, onRetry, sort, onToggleSort, onOpen, header }: Props) {
  return (
    <ScrollView className="-mt-4 flex-1 rounded-t-3xl bg-cream" contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 110 }}>
      {header}
      <View className="flex-row items-center justify-between">
        <Text className="text-3xl font-bold text-ink">Expenses</Text>
        {expenses.length > 1 && (
          <Pressable onPress={onToggleSort} className="flex-row items-center rounded-full bg-white px-3 py-2 active:opacity-70">
            <Ionicons name="swap-vertical" size={14} color="#2f3a28" />
            <Text className="ml-1 text-sm font-bold text-ink">{sort === "date" ? "Newest" : "Highest"}</Text>
          </Pressable>
        )}
      </View>

      <StateView loading={loading} error={error} onRetry={onRetry} />
      {!loading && !error && expenses.length === 0 && (
        <Text className="mt-2 text-base text-gray-500">Nothing spent yet. Tap Add expense whenever you pay for something on this trip.</Text>
      )}
      {expenses.length > 0 && <Text className="mt-1 text-xs text-gray-500">Tap an expense to edit or delete it</Text>}

      {expenses.map((e) => {
        const cat = categoryOf(e.category);
        return (
          <Pressable key={e.id} onPress={() => onOpen(e.id)} className="mt-3 flex-row items-center rounded-2xl bg-white px-4 py-3.5 active:opacity-70">
            <View className="h-11 w-11 items-center justify-center rounded-full bg-pin/50">
              <Ionicons name={cat.icon} size={20} color="#2f3a28" />
            </View>
            <View className="ml-3 flex-1">
              <Text numberOfLines={1} className="text-base font-bold text-ink">
                {e.note || cat.label}
              </Text>
              <Text className="text-sm text-gray-500">
                {cat.label} · {formatShort(e.spent_on)}
              </Text>
            </View>
            <Text className="ml-2 text-base font-bold text-ink">{formatMoney(e.amount)}</Text>
            <Ionicons name="chevron-forward" size={16} color="#9CA3AF" style={{ marginLeft: 8 }} />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
