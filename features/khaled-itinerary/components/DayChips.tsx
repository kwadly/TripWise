import { Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { ItineraryDay } from "@/features/khaled-itinerary/types";

type Props = {
  days: ItineraryDay[];
  activeId: string;
  onSelect: (id: string) => void;
};

export default function DayChips({ days, activeId, onSelect }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <View className="h-12 w-12 items-center justify-center rounded-full bg-[#2f3a28]">
          <MaterialCommunityIcons name="calendar-edit" size={24} color="#FFFFFF" />
        </View>
        {days.map((day) => {
          const isActive = day.id === activeId;
          return (
            <Pressable
              key={day.id}
              onPress={() => onSelect(day.id)}
              className={`rounded-full px-5 py-3 ${isActive ? "bg-[#2f3a28]" : "bg-white"}`}
            >
              <Text
                className={`text-base font-bold ${isActive ? "text-white" : "text-gray-500"}`}
              >
                {day.chip}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
