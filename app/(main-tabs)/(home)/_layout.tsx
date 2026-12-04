import { Stack } from "expo-router";
import { colors } from "@/constants/theme";

export const unstable_settings = {
  initialRouteName: "home",
};

export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }}
    />
  );
}
