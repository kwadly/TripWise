import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Photo from "@/components/ui/Photo";
import type { ItineraryItem } from "@/lib/types";

type Props = {
  item: ItineraryItem;
  index: number;
  onRemove: () => void;
};

export default function PlaceCard({ item, index, onRemove }: Props) {
  return (
    <View className="flex-row rounded-3xl border border-gray-100 bg-white p-4 shadow-md">
      <View className="flex-1 pr-3">
        <View className="flex-row items-center">
          <View className="h-7 w-7 items-center justify-center rounded-full bg-[#c1cb9c]">
            <Text className="text-sm font-bold text-[#2f3a28]">{index}</Text>
          </View>
          <Text numberOfLines={2} className="ml-3 flex-1 text-lg font-bold text-gray-900">
            {item.name}
          </Text>
        </View>

        {item.address && (
          <View className="mt-3 flex-row items-center">
            <Ionicons name="location-outline" size={18} color="#6B7280" />
            <Text numberOfLines={1} className="ml-2 flex-1 text-base text-gray-500">
              {item.address}
            </Text>
          </View>
        )}

        <View className="mt-3 flex-row items-center gap-2">
          {item.category && (
            <View className="rounded-lg bg-gray-100 px-3 py-1.5">
              <Text className="text-sm font-semibold text-gray-700">{item.category}</Text>
            </View>
          )}
          {item.rating != null && (
            <View className="flex-row items-center rounded-lg bg-gray-100 px-2.5 py-1.5">
              <Ionicons name="star" size={12} color="#E8A33D" />
              <Text className="ml-1 text-sm font-semibold text-gray-700">{item.rating.toFixed(1)}</Text>
            </View>
          )}
        </View>
      </View>
      <View className="items-end justify-between">
        <Pressable accessibilityLabel={`Remove ${item.name}`} hitSlop={8} onPress={onRemove}>
          <Ionicons name="close" size={20} color="#9CA3AF" />
        </Pressable>
        <Photo uri={item.photo_url} style={{ width: 80, height: 80, borderRadius: 12 }} icon="location-outline" />
      </View>
    </View>
  );
}
