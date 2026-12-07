import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { colors } from "@/constants/theme";
import { EXPENSE_CATEGORIES } from "@/lib/budget";
import { formatDayChip } from "@/lib/dates";
import { useExpenseForm } from "@/features/mohammed-budget/hooks/useExpenseForm";

export default function AddExpenseScreen() {
  const router = useRouter();
  const form = useExpenseForm();

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={["top", "bottom"]}>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View className="flex-row items-center px-4 py-4">
          <View className="w-16" />
          <Text className="flex-1 text-center text-lg font-bold text-ink">{form.editing ? "Edit expense" : "Add expense"}</Text>
          <Pressable className="w-16 items-end" onPress={() => router.back()} hitSlop={8}>
            <Text className="text-base text-gray-500">Cancel</Text>
          </Pressable>
        </View>

        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 24 }}>
          <View className={`mt-4 flex-row items-center border-b px-4 pb-4 ${form.errors.amount ? "border-red-400" : "border-ink/10"}`}>
            <Text className="text-3xl font-bold text-ink">EGP</Text>
            <TextInput
              value={form.amount}
              onChangeText={form.setAmount}
              placeholder="0.00"
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
              autoFocus={!form.editing}
              accessibilityLabel="Amount"
              className="ml-3 min-w-0 flex-1 text-right text-4xl font-bold text-ink"
            />
          </View>
          {form.errors.amount && <Text className="mt-1.5 px-4 text-sm text-red-600">{form.errors.amount}</Text>}

          <View className="px-4 pt-6">
            <Text className="mb-3 text-base font-bold text-ink">Category</Text>
            <View className="flex-row flex-wrap gap-2">
              {EXPENSE_CATEGORIES.map((c) => {
                const active = form.category === c.id;
                return (
                  <Pressable
                    key={c.id}
                    onPress={() => form.setCategory(c.id)}
                    className={`flex-row items-center rounded-full px-4 py-2.5 ${active ? "bg-ink" : "bg-white"}`}
                  >
                    <Ionicons name={c.icon} size={16} color={active ? "#ffffff" : colors.ink} />
                    <Text className={`ml-2 font-bold ${active ? "text-white" : "text-ink"}`}>{c.label}</Text>
                  </Pressable>
                );
              })}
            </View>
            {form.errors.category && <Text className="mt-1.5 text-sm text-red-600">{form.errors.category}</Text>}

            {form.days.length > 0 && (
              <>
                <Text className="mb-3 mt-6 text-base font-bold text-ink">Date</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View className="flex-row gap-2">
                    {form.days.map((d) => (
                      <Pressable key={d} onPress={() => form.setSpentOn(d)} className={`rounded-full px-4 py-2.5 ${form.spentOn === d ? "bg-ink" : "bg-white"}`}>
                        <Text className={`font-bold ${form.spentOn === d ? "text-white" : "text-ink"}`}>{formatDayChip(d)}</Text>
                      </Pressable>
                    ))}
                  </View>
                </ScrollView>
              </>
            )}

            <View className="mt-6">
              <FormField label="Note (optional)" value={form.note} onChangeText={form.setNote} error={form.errors.note} placeholder="e.g. Dinner at Katz's" maxLength={140} />
            </View>
            {form.formError && <Text className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{form.formError}</Text>}
          </View>
        </ScrollView>

        <View className="px-4 pb-2">
          <PrimaryButton label={form.editing ? "Save changes" : "Save expense"} onPress={form.save} loading={form.saving} />
          {form.editing && (
            <Pressable onPress={form.remove} className="mt-1 flex-row items-center justify-center py-3 active:opacity-70">
              <Ionicons name="trash-outline" size={18} color="#dc2626" />
              <Text className="ml-2 font-bold text-red-600">Delete expense</Text>
            </Pressable>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
