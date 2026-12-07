import { useState } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import CountryMap from "@/components/maps/CountryMap";
import type { MapFocus } from "@/components/maps/types";
import { WORLD, centerOn } from "@/lib/geo";
import AddVisitedPlacesSheet from "@/features/aya-travel-map/components/AddVisitedPlacesSheet";
import MapToolbar from "@/features/aya-travel-map/components/MapToolbar";
import VisitSummary from "@/features/aya-travel-map/components/VisitSummary";
import { useMyVisitedCountries } from "@/features/aya-travel-map/hooks/useVisitedCountries";

export default function TravelMapScreen() {
  const { visited, codes, toggle, adding } = useMyVisitedCountries();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [home, setHome] = useState<MapFocus | null>(null);
  if (!home && visited.data) setHome(centerOn(visited.data));
  const [picked, setFocus] = useState<MapFocus | null>(null);
  const focus = picked ?? home ?? WORLD;
  const flyTo = (c: { latitude: number; longitude: number }) => setFocus({ latitude: c.latitude, longitude: c.longitude, delta: 14 });

  return (
    <View className="flex-1 bg-background">
      <View className="flex-1 overflow-hidden">
        <CountryMap countries={visited.data} focus={focus} />
        <View pointerEvents="box-none" className="absolute left-0 right-0 top-0">
          <MapToolbar
            onBack={() => (router.canGoBack() ? router.back() : router.navigate("/profile"))}
            onRecenter={() => setFocus(null)}
          />
        </View>
      </View>

      <VisitSummary
        query={visited}
        adding={adding}
        onAdd={() => setSheetOpen(true)}
        onFocus={flyTo}
        onRemove={(c) => toggle(c.code, c.name)}
      />

      <AddVisitedPlacesSheet
        visible={sheetOpen}
        selected={codes}
        onClose={() => setSheetOpen(false)}
        onSelect={(code, name) => toggle(code, name, flyTo)}
      />
    </View>
  );
}
