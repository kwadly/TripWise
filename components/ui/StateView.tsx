import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { errorMessage } from "@/lib/errors";

type Props = {
  loading?: boolean;
  error?: unknown;
  empty?: boolean;
  emptyTitle?: string;
  emptyText?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onRetry?: () => void;
};

export default function StateView({ loading, error, empty, emptyTitle, emptyText, icon = "compass-outline", onRetry }: Props) {
  if (loading)
    return (
      <View className="items-center py-10">
        <ActivityIndicator color="#2f3a28" />
      </View>
    );
  if (error)
    return (
      <View className="items-center px-6 py-10">
        <Ionicons name="cloud-offline-outline" size={36} color="#9CA3AF" />
        <Text className="mt-3 text-center text-base font-semibold text-ink">{errorMessage(error)}</Text>
        {onRetry && (
          <Pressable onPress={onRetry} className="mt-4 rounded-full bg-pin px-5 py-2.5 active:opacity-80">
            <Text className="font-bold text-ink">Try again</Text>
          </Pressable>
        )}
      </View>
    );
  if (empty)
    return (
      <View className="items-center px-6 py-10">
        <Ionicons name={icon} size={36} color="#9CA3AF" />
        {emptyTitle && <Text className="mt-3 text-center text-base font-bold text-ink">{emptyTitle}</Text>}
        {emptyText && <Text className="mt-1 text-center text-sm text-gray-500">{emptyText}</Text>}
      </View>
    );
  return null;
}
