import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function StepHeader({ step, total = 3 }: { step: number; total?: number }) {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-row items-center px-5 pb-4" style={{ paddingTop: insets.top + 12 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={() => router.back()}
        className="h-10 w-10 items-center justify-center rounded-full bg-white"
      >
        <Text className="text-[28px] leading-[30px] text-[#2f3a28]">‹</Text>
      </Pressable>
      <View className="ml-4 h-[4px] flex-1 rounded-full bg-[#2f3a28]/10">
        <View className="h-[4px] rounded-full bg-[#2f3a28]" style={{ width: `${(step / total) * 100}%` }} />
      </View>
    </View>
  );
}
