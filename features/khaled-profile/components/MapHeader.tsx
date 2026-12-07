import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CountryMap from "@/components/maps/CountryMap";
import { useUserId } from "@/hooks/useAuth";
import { WORLD } from "@/lib/geo";
import { useVisitedCountries } from "@/features/aya-travel-map/hooks/useVisitedCountries";

export default function MapHeader() {
  const insets = useSafeAreaInsets();
  const visited = useVisitedCountries(useUserId());
  const open = () => router.push("/travel-map");

  return (
    <Pressable onPress={open} className="overflow-hidden bg-[#e5e3df]" style={{ height: 150 + insets.top }}>
      <CountryMap countries={visited.data} focus={WORLD} interactive={false} />
      <View pointerEvents="box-none" className="absolute right-3 flex-row" style={{ top: insets.top + 8 }}>
        <Pressable onPress={open} className="rounded-full bg-white/90 px-4 py-2.5 active:opacity-80">
          <Text className="text-base font-semibold text-gray-900">Add visited places</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}
