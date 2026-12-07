import { useMemo, useState } from "react";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import PlacesMap from "@/components/maps/PlacesMap";
import StateView from "@/components/ui/StateView";
import { formatDayChip, tripDays } from "@/lib/dates";
import { directionsUrl } from "@/services/placeService";
import { useItineraryItems } from "@/hooks/useItinerary";
import { useCurrentTrip } from "@/hooks/useTrips";
import { formatLeg } from "@/features/khaled-itinerary/components/TravelLeg";
import { useDayRoute } from "@/features/khaled-itinerary/hooks/useItineraryView";

export default function TripMapScreen() {
  const trip = useCurrentTrip();
  const items = useItineraryItems(trip.data?.id);
  const [day, setDay] = useState<string | null>(null);
  const days = trip.data ? tripDays(trip.data.start_date, trip.data.end_date) : [];
  const visible = useMemo(() => (items.data ?? []).filter((i) => !day || i.day === day), [items.data, day]);
  const route = useDayRoute(day ? visible : []);
  const total = route.legs?.reduce((a, l) => ({ seconds: a.seconds + l.seconds, meters: a.meters + l.meters }), { seconds: 0, meters: 0 });
  const center = trip.data?.latitude != null ? { latitude: trip.data.latitude, longitude: trip.data.longitude! } : null;

  return (
    <View className="flex-1 bg-cream">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="max-h-[68px] grow-0">
        <View className="flex-row items-center gap-2 px-4 py-3">
          {[null, ...days].map((d) => (
            <Pressable key={d ?? "all"} onPress={() => setDay(d)} className={`rounded-full px-4 py-2.5 ${day === d ? "bg-ink" : "bg-white"}`}>
              <Text className={`font-bold ${day === d ? "text-white" : "text-gray-500"}`}>{d ? formatDayChip(d) : "All days"}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <StateView loading={trip.loading || items.loading} error={trip.error ?? items.error} onRetry={items.reload} />
      {!items.loading && (
        <View className="flex-1 overflow-hidden">
          <PlacesMap
            center={center}
            pins={visible.map((i) => ({ id: i.id, title: i.name, subtitle: i.address ?? undefined, latitude: i.latitude, longitude: i.longitude }))}
          />
          {visible.length === 0 && (
            <View className="absolute left-4 right-4 top-4 rounded-2xl bg-white/95 px-4 py-3">
              <Text className="text-center text-sm text-gray-600">No places {day ? "on this day" : "in this trip"} yet. Add some from the itinerary.</Text>
            </View>
          )}
          {day && visible.length > 1 && (
            <View className="absolute bottom-5 left-4 right-4 flex-row items-center rounded-2xl bg-white px-4 py-3 shadow-md">
              <View className="flex-1">
                <Text className="text-base font-bold text-ink">{visible.length} stops</Text>
                <Text className="text-sm text-gray-500">{total ? formatLeg(total) : route.loading ? "Calculating route…" : "Route unavailable"}</Text>
              </View>
              <Pressable onPress={() => Linking.openURL(directionsUrl(visible))} className="flex-row items-center rounded-full bg-pin px-4 py-2.5 active:opacity-80">
                <MaterialCommunityIcons name="directions" size={20} color="#2f3a28" />
                <Text className="ml-1.5 font-bold text-ink">Directions</Text>
              </Pressable>
            </View>
          )}
        </View>
      )}
    </View>
  );
}
