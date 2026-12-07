import { useState } from "react";
import { Modal, Pressable, Text } from "react-native";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { errorMessage } from "@/lib/errors";
import { parseAmount, validateBudget } from "@/lib/validation";

type Props = { current: number | null; saving: boolean; onSave: (amount: number | null) => Promise<unknown>; onClose: () => void };

export default function BudgetModal({ current, saving, onSave, onClose }: Props) {
  const [value, setValue] = useState(current ? String(current) : "");
  const [error, setError] = useState<string>();

  const submit = async (amount: number | null) => {
    try {
      await onSave(amount);
      onClose();
    } catch (e) {
      setError(errorMessage(e));
    }
  };

  const save = () => {
    const problem = validateBudget(value);
    setError(problem);
    if (!problem) submit(parseAmount(value));
  };

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 items-center justify-center bg-black/40 px-6" onPress={onClose}>
        <Pressable className="w-full rounded-3xl bg-cream p-5" onPress={() => {}}>
          <Text className="text-xl font-bold text-ink">Trip budget</Text>
          <Text className="mb-4 mt-1 text-sm text-gray-500">The most you want to spend on this trip. Every expense you add counts against it.</Text>
          <FormField label="Budget (EGP)" value={value} onChangeText={setValue} error={error} keyboardType="decimal-pad" placeholder="e.g. 25000" autoFocus onSubmitEditing={save} />
          <PrimaryButton label="Save budget" onPress={save} loading={saving} />
          {current != null && (
            <Pressable onPress={() => submit(null)} className="mt-1 items-center py-3 active:opacity-70">
              <Text className="font-bold text-red-600">Remove budget</Text>
            </Pressable>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
