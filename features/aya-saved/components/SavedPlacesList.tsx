import { useState } from "react";
import { View } from "react-native";
import AddToTripSheet from "@/components/places/AddToTripSheet";
import PlaceRow from "@/components/places/PlaceRow";
import StateView from "@/components/ui/StateView";
import { columnsToPlace, type Place } from "@/lib/types";
import { useSavedPlaces } from "@/hooks/useSavedPlaces";

export default function SavedPlacesList() {
  const saved = useSavedPlaces();
  const [selected, setSelected] = useState<Place | null>(null);
  const places = (saved.data ?? []).map(columnsToPlace);

  return (
    <View className="mt-3">
      <StateView
        loading={saved.loading}
        error={saved.error}
        onRetry={saved.reload}
        empty={!saved.loading && places.length === 0}
        emptyTitle="Nothing saved yet"
        emptyText="Tap the heart on any place to save it here."
        icon="heart-outline"
      />
      {places.map((place) => (
        <PlaceRow key={place.id} place={place} saved onToggleSave={() => saved.toggle(place)} onAdd={() => setSelected(place)} />
      ))}
      <AddToTripSheet place={selected} onClose={() => setSelected(null)} />
    </View>
  );
}
