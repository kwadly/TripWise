import { Image, Pressable, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import type { ProfileTrip } from "@/features/khaled-profile/types";

type Props = {
  trip: ProfileTrip;
  onPress: () => void;
};

export default function TripCard({ trip, onPress }: Props) {
  return (
    <Pressable className="mb-6 mt-6 flex-row active:opacity-80" onPress={onPress}>
      <Image
        source={trip.image}
        resizeMode="cover"
        style={{ width: 80, height: 80, borderRadius: 12 }}
      />

      <View className="ml-4 flex-1">
        <View className="flex-row items-center justify-between">
          <View className="rounded-lg bg-[#c1cb9c]/40 px-3 py-1.5">
            <Text className="text-sm font-bold text-[#2f3a28]">{trip.daysLeft} days left</Text>
          </View>
          <View className="flex-row gap-4">
            <Ionicons name="arrow-redo" size={22} color="#6B7280" />
            <Ionicons name="ellipsis-horizontal" size={22} color="#6B7280" />
          </View>
        </View>

        <Text className="mt-2 text-lg text-gray-900">{trip.title}</Text>

        <View className="mt-1 flex-row items-center">
          <Text className="text-base text-gray-500">
            {trip.dates} • {trip.placesCount === 0 ? "No places" : `${trip.placesCount} places`}
          </Text>
        </View>

        <View className="mt-3 flex-row items-center">
          <Pressable className="flex-1 flex-row items-center justify-center rounded-full border border-gray-300 py-3 active:opacity-70">
            <MaterialCommunityIcons name="map-marker-path" size={22} color="#111827" />
            <Text className="ml-2 text-base font-bold text-gray-900">Track this trip</Text>
          </Pressable>
          <Ionicons name="eye-off-outline" size={26} color="#6B7280" style={{ marginLeft: 14 }} />
        </View>
      </View>
    </Pressable>
  );
}
