import "../global.css";
import { Stack, type ErrorBoundaryProps } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { errorMessage } from "@/lib/errors";

function RootStack() {
  const { session, ready } = useAuth();
  if (!ready) return null;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#F5F3EE" } }}>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(main-tabs)" />
        <Stack.Screen name="new-trip/index" />
        <Stack.Screen name="new-trip/dates" />
        <Stack.Screen name="new-trip/landmarks" />
        <Stack.Screen name="trip/[id]" />
        <Stack.Screen name="search" />
        <Stack.Screen name="explore" />
        <Stack.Screen name="guides/index" />
        <Stack.Screen name="guides/[id]" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootStack />
    </AuthProvider>
  );
}

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return (
    <View className="flex-1 items-center justify-center bg-cream px-8">
      <Text className="text-2xl font-bold text-ink">Something went wrong</Text>
      <Text className="mt-2 text-center text-base text-gray-500">{errorMessage(error)}</Text>
      <Pressable onPress={retry} className="mt-6 rounded-full bg-pin px-6 py-3 active:opacity-80">
        <Text className="font-bold text-ink">Try again</Text>
      </Pressable>
    </View>
  );
}
