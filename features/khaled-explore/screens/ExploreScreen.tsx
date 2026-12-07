import { Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AddToTripSheet from "@/components/places/AddToTripSheet";
import PlaceRow from "@/components/places/PlaceRow";
import StateView from "@/components/ui/StateView";
import type { Place } from "@/lib/types";
import CategoryGrid from "@/features/khaled-explore/components/CategoryGrid";
import ListingRow from "@/features/khaled-explore/components/ListingRow";
import PhotoCardRow from "@/features/khaled-explore/components/PhotoCardRow";
import SearchBar from "@/features/khaled-explore/components/SearchBar";
import { useCurrentTrip } from "@/hooks/useTrips";
import { CATEGORIES, useExplore, type ExploreTarget } from "@/features/khaled-explore/hooks/useExplore";

export default function TripExploreScreen() {
  const trip = useCurrentTrip().data;
  const near = trip?.latitude != null ? { latitude: trip.latitude, longitude: trip.longitude! } : null;
  return <ExploreScreen destination={trip?.destination ?? ""} near={near} tripId={trip?.id} />;
}

export function DestinationExploreScreen() {
  const insets = useSafeAreaInsets();
  const { name = "", lat, lng } = useLocalSearchParams<{ name: string; lat?: string; lng?: string }>();
  const near = lat && lng ? { latitude: Number(lat), longitude: Number(lng) } : null;
  return (
    <View className="flex-1 bg-[#F5F3EE]" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center px-4">
        <Pressable accessibilityLabel="Back" hitSlop={8} onPress={() => (router.canGoBack() ? router.back() : router.navigate("/home"))}>
          <Ionicons name="arrow-back" size={24} color="#2f3a28" />
        </Pressable>
        <Text numberOfLines={1} className="ml-3 flex-1 text-2xl font-bold text-gray-900">
          {name}
        </Text>
      </View>
      <ExploreScreen destination={name} near={near} />
    </View>
  );
}

function ExploreScreen(target: ExploreTarget) {
  const vm = useExplore(target);
  const row = (place: Place) => (
    <PlaceRow
      key={place.id}
      place={place}
      saved={vm.saved.isSaved(place.id)}
      onToggleSave={() => vm.saved.toggle(place)}
      onAdd={() => vm.select(place)}
    />
  );

  return (
    <View className="flex-1 bg-[#F5F3EE]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View className="px-4 pb-8">
          <SearchBar value={vm.query} onChange={vm.setQuery} placeholder={`Search ${vm.destination || "places"}`} />
          <CategoryGrid categories={CATEGORIES} activeId={vm.category?.id} onPick={vm.pickCategory} />
          <View className="mt-6 h-px bg-gray-200" />

          {vm.searching ? (
            <>
              <Text className="mt-6 text-2xl font-bold text-gray-900">
                {vm.category ? `${vm.category.label} in ${vm.destination}` : "Results"}
              </Text>
              <StateView
                loading={vm.results.loading}
                error={vm.results.error}
                onRetry={vm.results.reload}
                empty={vm.results.data?.length === 0}
                emptyTitle="No places found"
                emptyText="Try another search."
              />
              {vm.results.data?.map(row)}
            </>
          ) : (
            <>
              {!!vm.tripId && <Text className="mt-6 text-2xl font-bold text-gray-900">Recommended near you</Text>}
              {!vm.tripId ? null : !vm.nearMe.enabled ? (
                <Pressable onPress={vm.nearMe.enable} className="mt-4 flex-row items-center rounded-2xl bg-white px-4 py-4 active:opacity-70">
                  <Ionicons name="navigate-circle" size={28} color="#2f3a28" />
                  <View className="ml-3 flex-1">
                    <Text className="text-base font-bold text-gray-900">Use my location</Text>
                    <Text className="text-sm text-gray-500">See popular places around you right now</Text>
                  </View>
                </Pressable>
              ) : (
                <>
                  <StateView
                    loading={vm.nearMe.locating || vm.nearMe.loading}
                    error={vm.nearMe.error}
                    onRetry={vm.nearMe.retry}
                    empty={vm.nearMe.places?.length === 0}
                    emptyTitle="Nothing popular nearby"
                  />
                  {vm.nearMe.places?.slice(0, 5).map(row)}
                </>
              )}

              <Text className="mt-6 text-2xl font-bold text-gray-900">Top sights</Text>
              <View className="mt-4">
                <StateView loading={vm.attractions.loading} error={vm.attractions.error} onRetry={vm.attractions.reload} />
                <PhotoCardRow places={vm.attractions.data ?? []} onPress={vm.select} />
              </View>

              <View className="mt-6 h-px bg-gray-200" />
              <Text className="mt-6 text-2xl font-bold text-gray-900">Guides</Text>
              {vm.guides.length === 0 && <Text className="mt-2 text-sm text-gray-500">No guides for {vm.destination} yet.</Text>}
              {vm.guides.map((guide) => (
                <ListingRow key={guide.id} guide={guide} />
              ))}
            </>
          )}
        </View>
      </ScrollView>
      <AddToTripSheet place={vm.selected} tripId={vm.tripId} onClose={() => vm.select(null)} />
    </View>
  );
}
