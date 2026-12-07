import { useEffect, useRef } from "react";
import { Text, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import type { MapPin } from "@/components/maps/types";

export default function PlacesMap({ pins, center }: { pins: MapPin[]; center: { latitude: number; longitude: number } | null }) {
  const ref = useRef<MapView>(null);

  useEffect(() => {
    if (pins.length > 1) ref.current?.fitToCoordinates(pins, { edgePadding: { top: 60, right: 60, bottom: 60, left: 60 }, animated: true });
  }, [pins]);

  const focus = pins[0] ?? center;
  return (
    <MapView
      ref={ref}
      style={{ flex: 1 }}
      initialRegion={focus ? { ...focus, latitudeDelta: 0.08, longitudeDelta: 0.08 } : undefined}
      region={pins.length === 1 ? { ...pins[0], latitudeDelta: 0.02, longitudeDelta: 0.02 } : undefined}
    >
      {pins.length > 1 && <Polyline coordinates={pins} strokeColor="#2f3a28" strokeWidth={3} lineDashPattern={[6, 6]} />}
      {pins.map((pin, i) => (
        <Marker key={`${pin.id}-${i}`} coordinate={pin} title={pin.title} description={pin.subtitle}>
          <View className="h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-ink">
            <Text className="text-sm font-bold text-white">{i + 1}</Text>
          </View>
        </Marker>
      ))}
    </MapView>
  );
}
