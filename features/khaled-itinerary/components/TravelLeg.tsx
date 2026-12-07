import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { RouteLeg } from "@/lib/types";

export const formatLeg = ({ seconds, meters }: RouteLeg) => {
  const mins = Math.max(1, Math.round(seconds / 60));
  const time = mins >= 60 ? `${Math.floor(mins / 60)} hr ${mins % 60} min` : `${mins} min`;
  return `${time} · ${(meters / 1000).toFixed(1)} km`;
};

export default function TravelLeg({ leg, loading }: { leg?: RouteLeg; loading: boolean }) {
  return (
    <View className="flex-row items-center py-2 pl-3">
      <View className="h-6 w-[2px] bg-gray-300" />
      <Ionicons name="car-outline" size={16} color="#6B7280" style={{ marginLeft: 12 }} />
      <Text className="ml-2 text-sm text-gray-500">{leg ? formatLeg(leg) : loading ? "Calculating…" : "Route unavailable"}</Text>
    </View>
  );
}
