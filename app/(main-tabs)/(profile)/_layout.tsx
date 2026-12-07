import { Stack } from "expo-router";
import { colors } from "@/constants/theme";

export const unstable_settings = {
  initialRouteName: "profile",
};

export default function ProfileStackLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }} />;
}
