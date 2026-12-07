import { Text, TextInput, View, type TextInputProps } from "react-native";

type Props = TextInputProps & { label: string; error?: string };

export default function FormField({ label, error, ...input }: Props) {
  return (
    <View className="mb-4">
      <Text className="mb-1.5 text-sm font-bold text-ink">{label}</Text>
      <TextInput
        placeholderTextColor="#9CA3AF"
        className={`rounded-2xl border bg-white px-4 py-3.5 text-base text-ink ${error ? "border-red-400" : "border-ink/10"}`}
        {...input}
      />
      {error && <Text className="mt-1.5 text-sm text-red-600">{error}</Text>}
    </View>
  );
}
