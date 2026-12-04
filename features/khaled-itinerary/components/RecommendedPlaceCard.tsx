import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { RecommendedPlace } from "@/features/khaled-itinerary/types";

type Props = {
  place: RecommendedPlace;
};

export default function RecommendedPlaceCard({ place }: Props) {
  return (
    <View className="h-16 w-60 flex-row items-stretch overflow-hidden rounded-2xl border border-dashed border-gray-300">
      <Image source={place.image} resizeMode="cover" style={{ width: 64, height: "100%" }} />
      <View className="flex-1 justify-center px-3">
        <Text className="text-lg leading-6 text-gray-900" numberOfLines={2}>
          {place.name}
        </Text>
      </View>
      <View className="justify-center pr-3">
        <Pressable className="h-10 w-10 items-center justify-center rounded-full bg-white active:opacity-70">
          <Ionicons name="add" size={22} color="#4B5563" />
        </Pressable>
      </View>
    </View>
  );
}
