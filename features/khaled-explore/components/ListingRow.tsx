import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Listing } from "@/features/khaled-explore/types";

type Props = {
  listing: Listing;
};

export default function ListingRow({ listing }: Props) {
  return (
    <Pressable className="flex-row items-center border-b border-gray-200 py-4 active:opacity-70">
      <View className="h-28 w-28 overflow-hidden rounded-xl bg-gray-200">
        <Image
          source={listing.image}
          resizeMode="cover"
          style={{ width: 112, height: 112, borderRadius: 12, backgroundColor: "#E5E7EB" }}
        />
      </View>

      <View className="ml-4 flex-1">
        <Text className="text-lg leading-7 text-gray-900" numberOfLines={2}>
          {listing.title}
        </Text>

        {listing.source && (
          <View className="mt-1 flex-row items-center">
            <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
              <Text className="text-xs font-bold text-gray-400">{listing.source.badge}</Text>
            </View>
            <Text className="ml-2 flex-1 text-base text-gray-500" numberOfLines={1}>
              {listing.source.label}
            </Text>
          </View>
        )}

        {listing.author && (
          <View>
            <View className="mt-1 flex-row items-center">
              <View className="h-8 w-8 items-center justify-center rounded-full bg-gray-200">
                <Ionicons name="person" size={16} color="#9CA3AF" />
              </View>
              <Text className="ml-2 text-base text-gray-500">{listing.author.name}</Text>
            </View>

            <View className="mt-3 flex-row items-center gap-5">
              <View className="flex-row items-center">
                <Ionicons name="heart-outline" size={24} color="#111827" />
                <Text className="ml-2 text-lg text-gray-800">{listing.author.likes}</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="eye-outline" size={24} color="#111827" />
                <Text className="ml-2 text-lg text-gray-800">{listing.author.views}</Text>
              </View>
              <Ionicons name="arrow-redo" size={22} color="#111827" />
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
}
