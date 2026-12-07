import { Tabs } from "expo-router/js-tabs";
import TripTabBar from "@/components/navigation/TripTabBar";
import { colors } from "@/constants/theme";

export default function TripTabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TripTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarPosition: "top",
        sceneStyle: { backgroundColor: colors.cream },
      }}
    >
      <Tabs.Screen name="itinerary" />
      <Tabs.Screen name="map" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="budget" />
    </Tabs>
  );
}
