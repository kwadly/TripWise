import { useEffect, useRef } from "react";
import { Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import type { CountryMapProps } from "@/components/maps/types";
import { flagOf } from "@/lib/geo";

export default function CountryMap({ countries = [], focus, interactive = true }: CountryMapProps) {
  const ref = useRef<MapView>(null);
  const region = { latitude: focus.latitude, longitude: focus.longitude, latitudeDelta: focus.delta, longitudeDelta: focus.delta };

  useEffect(() => {
    ref.current?.animateToRegion(region, 700);
  }, [focus]);

  return (
    <View pointerEvents={interactive ? "auto" : "none"} style={{ flex: 1 }}>
      <MapView
        ref={ref}
        style={{ flex: 1 }}
        initialRegion={region}
        scrollEnabled={interactive}
        zoomEnabled={interactive}
        rotateEnabled={false}
        pitchEnabled={false}
        toolbarEnabled={false}
      >
        {countries.map((c) => (
          <Marker key={c.code} coordinate={c} title={c.name}>
            <View className="h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-pin">
              <Text className="text-lg">{flagOf(c.code)}</Text>
            </View>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}
