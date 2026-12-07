import { Fragment } from "react";
import { ActivityIndicator, Linking, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import type { Place } from "@/lib/types";
import { directionsUrl } from "@/services/placeService";
import PlaceCard from "@/features/khaled-itinerary/components/PlaceCard";
import RecommendedPlaceCard from "@/features/khaled-itinerary/components/RecommendedPlaceCard";
import TravelLeg from "@/features/khaled-itinerary/components/TravelLeg";
import { useDayRoute } from "@/features/khaled-itinerary/hooks/useItineraryView";
import type { ItineraryDay } from "@/features/khaled-itinerary/types";

type Props = {
  tripId: string;
  day: ItineraryDay;
  startIndex: number;
  showDivider: boolean;
  isExpanded: boolean;
  onExpand: () => void;
  onRemove: (id: string) => void;
  recommended: Place[];
  recommendedLoading: boolean;
  showRecommended: boolean;
  onToggleRecommended: () => void;
  onAddRecommended: (place: Place) => void;
};

export default function DaySection({
  tripId,
  day,
  startIndex,
  showDivider,
  isExpanded,
  onExpand,
  onRemove,
  recommended,
  recommendedLoading,
  showRecommended,
  onToggleRecommended,
  onAddRecommended,
}: Props) {
  const route = useDayRoute(isExpanded ? day.items : []);

  return (
    <View>
      {showDivider && <View className="h-3 bg-black/5" />}

      <View className="px-4 py-4">
        <Pressable className="flex-row items-center justify-between" onPress={onExpand}>
          <View className="flex-1 flex-row items-baseline">
            <Text className="text-4xl font-bold text-gray-900">{day.title}</Text>
            {!isExpanded && day.items.length > 0 && (
              <Text className="ml-3 text-base text-gray-500">
                {day.items.length} place{day.items.length === 1 ? "" : "s"}
              </Text>
            )}
          </View>
          <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={24} color="#6B7280" />
        </Pressable>

        {isExpanded && (
          <View className="mt-5">
            {day.items.map((item, i) => (
              <Fragment key={item.id}>
                {i > 0 && <TravelLeg leg={route.legs?.[i - 1]} loading={route.loading} />}
                <PlaceCard item={item} index={startIndex + i + 1} onRemove={() => onRemove(item.id)} />
              </Fragment>
            ))}

            <View className={`flex-row items-center ${day.items.length ? "mt-4" : ""}`}>
              <Pressable
                onPress={() => router.push({ pathname: "/trip/[id]/add-place", params: { id: tripId, day: day.date } })}
                className="flex-1 flex-row items-center rounded-2xl bg-white px-4 py-3.5 active:opacity-70"
              >
                <Ionicons name="location" size={22} color="#6B7280" />
                <Text className="ml-3 text-lg text-gray-500">Add a place</Text>
              </Pressable>
              {day.items.length > 0 && (
                <Pressable
                  accessibilityLabel="Directions in Google Maps"
                  onPress={() => Linking.openURL(directionsUrl(day.items))}
                  className="ml-3 h-12 w-12 items-center justify-center rounded-full bg-white active:opacity-70"
                >
                  <MaterialCommunityIcons name="directions" size={24} color="#111827" />
                </Pressable>
              )}
            </View>

            <Pressable className="mt-6 flex-row items-center" onPress={onToggleRecommended}>
              <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
                <Ionicons name={showRecommended ? "chevron-down" : "chevron-forward"} size={20} color="#4B5563" />
              </View>
              <Text className="ml-3 text-base font-bold text-gray-600">Recommended places</Text>
              {recommendedLoading && <ActivityIndicator className="ml-2" color="#4B5563" />}
            </Pressable>

            {showRecommended && recommended.length > 0 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3">
                <View className="flex-row gap-3">
                  {recommended.map((place) => (
                    <RecommendedPlaceCard key={place.id} place={place} onAdd={() => onAddRecommended(place)} />
                  ))}
                </View>
              </ScrollView>
            )}
          </View>
        )}
      </View>
    </View>
  );
}
