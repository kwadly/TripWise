import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

type Props = {
  title: string;
  onDelete?: () => void;
};

export default function GuideHeader({ title, onDelete }: Props) {
  const router = useRouter();
  return (
    <View className="flex-row items-center bg-cream px-4 py-3">
      <Pressable className="w-10" accessibilityLabel="Back" onPress={() => (router.canGoBack() ? router.back() : router.navigate("/home"))} hitSlop={8}>
        <Ionicons name="arrow-back" size={24} color="#6b7280" />
      </Pressable>
      <Text className="flex-1 text-center text-lg font-bold text-ink" numberOfLines={1}>
        {title}
      </Text>
      <View className="w-10 items-end">
        {onDelete && (
          <Pressable accessibilityLabel="Delete guide" onPress={onDelete} hitSlop={8}>
            <Ionicons name="trash-outline" size={22} color="#6b7280" />
          </Pressable>
        )}
      </View>
    </View>
  );
}
