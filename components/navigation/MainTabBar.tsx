import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

const ACTIVE = "#1F2937";
const INACTIVE = "#9CA3AF";

export default function MainTabBar({ state }: BottomTabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isProfile = state.routes[state.index]?.name === "(profile)";

  return (
    <View
      className="flex-row items-center justify-around border-t border-gray-200 bg-cream pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
    >
      <Pressable
        className="p-2"
        accessibilityRole="button"
        accessibilityLabel="Home"
        onPress={() => router.navigate("/home")}
      >
        <Ionicons name="home" size={26} color={isProfile ? INACTIVE : ACTIVE} />
      </Pressable>

      <Pressable
        className="h-12 w-12 items-center justify-center rounded-full bg-pin"
        accessibilityRole="button"
        accessibilityLabel="Plan a new trip"
        onPress={() => router.push("/new-trip")}
      >
        <Ionicons name="add" size={32} color={colors.ink} />
      </Pressable>

      <Pressable
        className="p-2"
        accessibilityRole="button"
        accessibilityLabel="My profile"
        onPress={() => router.navigate("/profile")}
      >
        <Ionicons
          name={isProfile ? "person-circle" : "person-circle-outline"}
          size={30}
          color={isProfile ? ACTIVE : INACTIVE}
        />
      </Pressable>
    </View>
  );
}
