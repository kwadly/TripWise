import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { MapPin } from "@/components/maps/types";

const mapsUrl = (p: MapPin) => `https://www.google.com/maps/search/?api=1&query=${p.latitude},${p.longitude}`;

export default function PlacesMap({ pins }: { pins: MapPin[]; center: { latitude: number; longitude: number } | null }) {
  return (
    <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
      <View className="mb-4 flex-row items-center rounded-2xl bg-pin/40 px-4 py-3">
        <Ionicons name="phone-portrait-outline" size={20} color="#2f3a28" />
        <Text className="ml-3 flex-1 text-sm text-ink">The interactive map runs in the mobile app. Tap a place to open it in Google Maps.</Text>
      </View>
      {pins.map((pin, i) => (
        <Pressable key={pin.id} onPress={() => Linking.openURL(mapsUrl(pin))} className="mb-2 flex-row items-center rounded-2xl bg-white px-4 py-3.5 active:opacity-70">
          <View className="h-8 w-8 items-center justify-center rounded-full bg-ink">
            <Text className="text-sm font-bold text-white">{i + 1}</Text>
          </View>
          <View className="ml-3 flex-1">
            <Text className="text-base font-bold text-ink">{pin.title}</Text>
            {pin.subtitle && <Text numberOfLines={1} className="text-sm text-gray-500">{pin.subtitle}</Text>}
          </View>
          <Ionicons name="open-outline" size={18} color="#6B7280" />
        </Pressable>
      ))}
    </ScrollView>
  );
}
