import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Photo from "@/components/ui/Photo";
import { formatRange, tripStatus } from "@/lib/dates";
import type { TripWithCount } from "@/lib/types";
import { DESTINATIONS } from "@/features/lamees-new-trip/data/travel";

type Props = {
  trip: TripWithCount;
  onPress: () => void;
};

export default function TripCard({ trip, onPress }: Props) {
  const cover = DESTINATIONS.find((d) => d.city.toLowerCase() === trip.destination.toLowerCase())?.image;
  const status = tripStatus(trip.start_date, trip.end_date);
  return (
    <Pressable className="mt-6 flex-row active:opacity-80" onPress={onPress}>
      <Photo uri={cover} style={{ width: 80, height: 80, borderRadius: 12 }} icon="airplane" />

      <View className="ml-4 flex-1">
        <View className="flex-row items-center justify-between">
          <View className={`rounded-lg px-3 py-1.5 ${status === "Past trip" ? "bg-gray-200" : "bg-[#c1cb9c]/40"}`}>
            <Text className="text-sm font-bold text-[#2f3a28]">{status}</Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color="#6B7280" />
        </View>

        <Text className="mt-2 text-lg text-gray-900">Trip to {trip.destination}</Text>

        <Text className="mt-1 text-base text-gray-500">
          {formatRange(trip.start_date, trip.end_date)} •{" "}
          {trip.placeCount === 0 ? "No places" : `${trip.placeCount} place${trip.placeCount === 1 ? "" : "s"}`}
        </Text>
      </View>
    </Pressable>
  );
}
