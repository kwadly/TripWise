import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = { onBack: () => void; onRecenter: () => void };

export default function MapToolbar({ onBack, onRecenter }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View className="w-full flex-row items-center justify-between px-4 pb-4" style={{ paddingTop: insets.top + 16 }}>
      <Pressable
        accessibilityLabel="Go back"
        accessibilityRole="button"
        onPress={onBack}
        className="h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-sm"
      >
        <Ionicons name="arrow-back" size={23} color="#2f3a28" />
      </Pressable>
      <Pressable
        accessibilityLabel="Show Cairo"
        accessibilityRole="button"
        onPress={onRecenter}
        className="flex-row items-center rounded-full bg-white/90 px-4 py-3 shadow-sm"
      >
        <Ionicons name="locate" size={18} color="#2f3a28" />
        <Text className="ml-2 text-xs font-bold text-ink">Cairo</Text>
      </Pressable>
    </View>
  );
}
