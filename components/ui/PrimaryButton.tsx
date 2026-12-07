import { ActivityIndicator, Pressable, Text } from "react-native";

type Props = { label: string; onPress: () => void; loading?: boolean; disabled?: boolean; className?: string };

export default function PrimaryButton({ label, onPress, loading, disabled, className = "" }: Props) {
  const off = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={off}
      className={`h-[54px] flex-row items-center justify-center rounded-full ${off ? "bg-pin/55" : "bg-pin active:opacity-80"} ${className}`}
    >
      {loading ? <ActivityIndicator color="#2f3a28" /> : <Text className="text-[15px] font-bold text-ink">{label}</Text>}
    </Pressable>
  );
}
