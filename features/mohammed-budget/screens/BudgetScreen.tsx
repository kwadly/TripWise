import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useGlobalSearchParams, useRouter } from "expo-router";
import BudgetSummary from "@/features/mohammed-budget/components/BudgetSummary";
import ExpenseList from "@/features/mohammed-budget/components/ExpenseList";
import { colors } from "@/constants/theme";

export default function BudgetScreen() {
  const router = useRouter();
  const { id } = useGlobalSearchParams<{ id: string }>();

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={["bottom"]}>
      <BudgetSummary />

      <View className="flex-1">
        <ExpenseList />
        <View className="absolute bottom-6 left-0 right-0 items-center">
          <Pressable
            onPress={() => router.push(`/trip/${id}/add-expense`)}
            className="flex-row items-center rounded-full bg-pin px-6 py-4 active:opacity-80"
          >
            <Ionicons name="add" size={24} color={colors.ink} />
            <Text className="ml-2 text-base font-bold text-ink">
              Add expense
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}