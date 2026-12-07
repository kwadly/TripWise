import { Tabs } from "expo-router/js-tabs";
import MainTabBar from "@/components/navigation/MainTabBar";
import { colors } from "@/constants/theme";

export default function MainTabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <MainTabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.cream } }}
    >
      <Tabs.Screen name="(home)" />
      <Tabs.Screen name="(profile)" />
    </Tabs>
  );
}
