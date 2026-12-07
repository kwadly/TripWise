import { Stack } from "expo-router";
import { colors } from "@/constants/theme";

export default function TripLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }}>
      <Stack.Screen name="add-expense" options={{ presentation: "modal" }} />
      <Stack.Screen name="add-place" options={{ presentation: "modal" }} />
      <Stack.Screen name="publish" options={{ presentation: "modal" }} />
    </Stack>
  );
}
