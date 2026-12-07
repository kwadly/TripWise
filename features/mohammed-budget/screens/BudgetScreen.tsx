import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { colors } from "@/constants/theme";
import BudgetModal from "@/features/mohammed-budget/components/BudgetModal";
import BudgetSummary from "@/features/mohammed-budget/components/BudgetSummary";
import Breakdown from "@/features/mohammed-budget/components/Breakdown";
import ExpenseList from "@/features/mohammed-budget/components/ExpenseList";
import { useBudget } from "@/features/mohammed-budget/hooks/useBudget";

export default function BudgetScreen() {
  const router = useRouter();
  const vm = useBudget();
  const [editing, setEditing] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={["bottom"]}>
      <BudgetSummary
        total={vm.summary.total}
        budget={vm.budget}
        remaining={vm.summary.remaining}
        overBudget={vm.summary.overBudget}
        onEditBudget={() => setEditing(true)}
      />

      <View className="flex-1">
        <ExpenseList
          header={<Breakdown items={vm.summary.breakdown} />}
          expenses={vm.expenses}
          loading={vm.loading}
          error={vm.error}
          onRetry={vm.retry}
          sort={vm.sort}
          onToggleSort={vm.toggleSort}
          onOpen={(expenseId) => router.push({ pathname: "/trip/[id]/add-expense", params: { id: vm.tripId, expenseId } })}
        />
        <View className="absolute bottom-6 left-0 right-0 items-center">
          <Pressable
            onPress={() => router.push(`/trip/${vm.tripId}/add-expense`)}
            className="flex-row items-center rounded-full bg-pin px-6 py-4 active:opacity-80"
          >
            <Ionicons name="add" size={24} color={colors.ink} />
            <Text className="ml-2 text-base font-bold text-ink">Add expense</Text>
          </Pressable>
        </View>
      </View>

      {editing && (
        <BudgetModal current={vm.budget} saving={vm.savingBudget} onSave={vm.saveBudget} onClose={() => setEditing(false)} />
      )}
    </SafeAreaView>
  );
}
