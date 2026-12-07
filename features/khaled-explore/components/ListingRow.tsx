import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import Photo from "@/components/ui/Photo";
import { authorName, type Guide } from "@/lib/types";

type Props = {
  guide: Guide;
};

export default function ListingRow({ guide }: Props) {
  return (
    <Pressable onPress={() => router.push(`/guides/${guide.id}`)} className="flex-row items-center border-b border-gray-200 py-4 active:opacity-70">
      <Photo
        uri={guide.cover_url}
        source={guide.cover_url || guide.author ? undefined : require("@/assets/images/mohammed-guide/deli-hero.jpg")}
        style={{ width: 112, height: 112, borderRadius: 12 }}
      />
      <View className="ml-4 flex-1">
        <Text className="text-lg leading-7 text-gray-900" numberOfLines={2}>
          {guide.title}
        </Text>
        <View className="mt-1 flex-row items-center">
          <View className="h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-gray-200">
            {guide.author?.avatar_url ? (
              <Photo uri={guide.author.avatar_url} style={{ width: 32, height: 32 }} />
            ) : (
              <Ionicons name="person" size={16} color="#9CA3AF" />
            )}
          </View>
          <Text numberOfLines={1} className="ml-2 flex-1 text-base text-gray-500">
            {authorName(guide.author)}
          </Text>
        </View>
        <View className="mt-3 flex-row items-center">
          <Ionicons name="location-outline" size={20} color="#111827" />
          <Text className="ml-2 text-base text-gray-800">
            {guide.placeCount ?? 0} places · {guide.destination}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
