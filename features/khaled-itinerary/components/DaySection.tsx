import { Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import PlaceCard from "@/features/khaled-itinerary/components/PlaceCard";
import RecommendedPlaceCard from "@/features/khaled-itinerary/components/RecommendedPlaceCard";
import type {
  ItineraryDay,
  ItineraryPlace,
  RecommendedPlace,
} from "@/features/khaled-itinerary/types";

type Props = {
  day: ItineraryDay;
  showDivider: boolean;
  isExpanded: boolean;
  onExpand: () => void;
  places: ItineraryPlace[];
  recommended: RecommendedPlace[];
  showRecommended: boolean;
  onToggleRecommended: () => void;
};

export default function DaySection({
  day,
  showDivider,
  isExpanded,
  onExpand,
  places,
  recommended,
  showRecommended,
  onToggleRecommended,
}: Props) {
  return (
    <View>
      {showDivider && <View className="h-3 bg-black/5" />}

      <View className="px-4 py-4">
        <Pressable className="flex-row items-center justify-between" onPress={onExpand}>
          <View className="flex-1 flex-row items-baseline">
            <Text className="text-4xl font-bold text-gray-900">{day.title}</Text>
          </View>
          <Ionicons
            name={isExpanded ? "ellipsis-horizontal" : "chevron-down"}
            size={24}
            color="#6B7280"
          />
        </Pressable>

        {isExpanded && (
          <View className="mt-5">
            {places.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}

            <View className="flex-row items-center">
              <Pressable className="flex-1 flex-row items-center rounded-2xl bg-white px-4 py-3.5 active:opacity-70">
                <Ionicons name="location" size={22} color="#6B7280" />
                <Text className="ml-3 text-lg text-gray-500">Add a place</Text>
              </Pressable>
              <Pressable className="ml-3 h-12 w-12 items-center justify-center rounded-full bg-white active:opacity-70">
                <MaterialCommunityIcons name="note-outline" size={22} color="#111827" />
              </Pressable>
              <Pressable className="ml-3 h-12 w-12 items-center justify-center rounded-full bg-white active:opacity-70">
                <MaterialCommunityIcons name="format-list-checks" size={22} color="#111827" />
              </Pressable>
            </View>

            <Pressable className="mt-6 flex-row items-center" onPress={onToggleRecommended}>
              <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
                <Ionicons
                  name={showRecommended ? "chevron-down" : "chevron-forward"}
                  size={20}
                  color="#4B5563"
                />
              </View>
              <Text className="ml-3 text-base font-bold text-gray-600">Recommended places</Text>
            </Pressable>

            {showRecommended && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3">
                <View className="flex-row gap-3">
                  {recommended.map((place) => (
                    <RecommendedPlaceCard key={place.name} place={place} />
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
