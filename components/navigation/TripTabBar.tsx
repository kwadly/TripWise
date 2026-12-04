import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TABS = [
  { name: "overview", label: "Overview" },
  { name: "itinerary", label: "Itinerary" },
  { name: "explore", label: "Explore" },
  { name: "budget", label: "$" },
  { name: "journal", label: "Journal" },
];

export default function TripTabBar({ state, navigateToTab }: BottomTabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const activeName = state.routes[state.index]?.name;

  return (
    <View className="bg-cream" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center px-4 py-3">
        <View className="w-20 items-start">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to profile"
            onPress={() => router.navigate("/profile")}
          >
            <Ionicons name="arrow-back" size={26} color="#111827" />
          </Pressable>
        </View>
        <Text className="flex-1 text-center text-lg font-bold text-gray-900">
          Trip to New York City
        </Text>
        <View className="w-20 flex-row items-center justify-end gap-4">
          <Ionicons name="arrow-redo" size={24} color="#6B7280" />
          <Ionicons name="ellipsis-horizontal" size={24} color="#6B7280" />
        </View>
      </View>

      <View className="flex-row justify-between border-b border-gray-200 px-2">
        {TABS.map((tab) => {
          const isActive = tab.name === activeName;
          const route = state.routes.find((r) => r.name === tab.name);
          const exists = route !== undefined;
          return (
            <Pressable
              key={tab.name}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive, disabled: !exists }}
              className={`border-b-2 px-2 py-3 ${isActive ? "border-ink" : "border-transparent"}`}
              onPress={() => route && navigateToTab(route.key)}
            >
              <Text
                numberOfLines={1}
                className={`text-base font-semibold ${isActive ? "text-ink" : "text-gray-500"}`}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
