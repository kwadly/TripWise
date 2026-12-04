import { Image, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ItineraryPlace } from "@/features/khaled-itinerary/types";

type Props = {
  place: ItineraryPlace;
};

export default function PlaceCard({ place }: Props) {
  return (
    <View className="mb-4 flex-row rounded-3xl border border-gray-100 bg-white p-4 shadow-md">
      <View className="flex-1 pr-3">
        <View className="flex-row items-center">
          <View className="h-7 w-7 items-center justify-center rounded-full bg-[#c1cb9c]">
            <Text className="text-sm font-bold text-[#2f3a28]">{place.id}</Text>
          </View>
          <Text className="ml-3 flex-1 text-lg font-bold text-gray-900">{place.name}</Text>
        </View>

        <View className="mt-3 flex-row items-center">
          <Ionicons name="time-outline" size={20} color="#6B7280" />
          <Text className="ml-2 text-base text-gray-500">{place.hours}</Text>
        </View>

        <View className="mt-3 self-start rounded-lg bg-gray-100 px-3 py-1.5">
          <Text className="text-sm font-semibold text-gray-700">{place.category}</Text>
        </View>
      </View>
      <Image
        source={place.image}
        resizeMode="cover"
        style={{ width: 80, height: 80, borderRadius: 12, alignSelf: "center" }}
      />
    </View>
  );
}
