import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { confirm, notify } from "@/components/ui/notify";
import { errorMessage } from "@/lib/errors";
import { removeTrip, useCurrentTrip, useTripId } from "@/hooks/useTrips";

const TABS = [
  { name: "itinerary", label: "Itinerary" },
  { name: "map", label: "Map" },
  { name: "explore", label: "Explore" },
  { name: "budget", label: "$" },
];

export default function TripTabBar({ state }: BottomTabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const id = useTripId();
  const { data: trip } = useCurrentTrip();
  const activeName = state.routes[state.index]?.name;

  const onDelete = async () => {
    if (!(await confirm("Delete this trip?", "Its itinerary and expenses will be deleted too."))) return;
    try {
      await removeTrip(id);
      router.navigate("/profile");
    } catch (e) {
      notify("Couldn't delete trip", errorMessage(e));
    }
  };

  return (
    <View className="bg-cream" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center px-4 py-3">
        <View className="w-20 items-start">
          <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => (router.canGoBack() ? router.back() : router.navigate("/profile"))}>
            <Ionicons name="arrow-back" size={26} color="#111827" />
          </Pressable>
        </View>
        <Text numberOfLines={1} className="flex-1 text-center text-lg font-bold text-gray-900">
          {trip ? `Trip to ${trip.destination}` : " "}
        </Text>
        <View className="w-20 flex-row items-center justify-end gap-4">
          <Pressable accessibilityLabel="Publish as guide" hitSlop={8} onPress={() => router.push(`/trip/${id}/publish`)}>
            <Ionicons name="arrow-redo" size={24} color="#6B7280" />
          </Pressable>
          <Pressable accessibilityLabel="Delete trip" hitSlop={8} onPress={onDelete}>
            <Ionicons name="trash-outline" size={22} color="#6B7280" />
          </Pressable>
        </View>
      </View>

      <View className="flex-row justify-around border-b border-gray-200 px-2">
        {TABS.map((tab) => {
          const isActive = tab.name === activeName;
          return (
            <Pressable
              key={tab.name}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              className={`border-b-2 px-3 py-3 ${isActive ? "border-ink" : "border-transparent"}`}
              onPress={() => router.navigate(`/trip/${id}/${tab.name}`)}
            >
              <Text numberOfLines={1} className={`text-base font-semibold ${isActive ? "text-ink" : "text-gray-500"}`}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
