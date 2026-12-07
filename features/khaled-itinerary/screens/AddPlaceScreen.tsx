import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PlaceRow from "@/components/places/PlaceRow";
import StateView from "@/components/ui/StateView";
import { formatDayChip } from "@/lib/dates";
import { columnsToPlace, type Place } from "@/lib/types";
import { useItineraryActions, useItineraryItems } from "@/hooks/useItinerary";
import { usePlaceSearch } from "@/hooks/usePlaces";
import { useSavedPlaces } from "@/hooks/useSavedPlaces";
import { useTrip } from "@/hooks/useTrips";

export default function AddPlaceScreen() {
  const insets = useSafeAreaInsets();
  const { id, day } = useLocalSearchParams<{ id: string; day: string }>();
  const trip = useTrip(id);
  const items = useItineraryItems(id);
  const { add } = useItineraryActions(id);
  const saved = useSavedPlaces();
  const [query, setQuery] = useState("");
  const near = trip.data?.latitude != null ? { latitude: trip.data.latitude, longitude: trip.data.longitude! } : null;
  const results = usePlaceSearch(query, { near });
  const addedIds = new Set(items.data?.filter((i) => i.day === day).map((i) => i.place_id));
  const searching = query.trim().length >= 2;
  const list: Place[] = searching ? results.data ?? [] : (saved.data ?? []).map(columnsToPlace);

  return (
    <View className="flex-1 bg-cream" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center px-4 pb-3">
        <Pressable accessibilityLabel="Close" hitSlop={8} onPress={() => router.back()}>
          <Ionicons name="close" size={26} color="#111827" />
        </Pressable>
        <Text className="flex-1 text-center text-lg font-bold text-gray-900">Add to {day ? formatDayChip(day) : "trip"}</Text>
        <View className="w-[26px]" />
      </View>
      <View className="mx-4 flex-row items-center rounded-2xl bg-white px-4 py-3">
        <Ionicons name="search" size={20} color="#6B7280" />
        <TextInput
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder={`Search places in ${trip.data?.destination ?? "your destination"}`}
          placeholderTextColor="#9CA3AF"
          className="ml-3 flex-1 text-base text-gray-900"
          returnKeyType="search"
        />
      </View>
      <ScrollView className="mt-2 flex-1 px-4" keyboardShouldPersistTaps="handled">
        {!searching && list.length > 0 && <Text className="mb-1 mt-3 text-sm font-bold text-gray-500">From your saved places</Text>}
        <StateView
          loading={searching && results.loading}
          error={searching && results.error}
          onRetry={results.reload}
          empty={searching && !results.loading && !results.error && list.length === 0}
          emptyTitle="No places found"
          emptyText="Try a different name or category."
        />
        {list.map((place) => (
          <PlaceRow
            key={place.id}
            place={place}
            saved={saved.isSaved(place.id)}
            onToggleSave={() => saved.toggle(place)}
            added={addedIds.has(place.id)}
            onAdd={() => add(day, place)}
          />
        ))}
      </ScrollView>
    </View>
  );
}
