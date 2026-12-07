import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Photo from "@/components/ui/Photo";
import type { Place } from "@/lib/types";

type Props = {
  place: Place;
  onAdd: () => void;
};

export default function RecommendedPlaceCard({ place, onAdd }: Props) {
  return (
    <View className="h-16 w-60 flex-row items-stretch overflow-hidden rounded-2xl border border-dashed border-gray-300">
      <Photo uri={place.photoUrl} style={{ width: 64, height: "100%" }} />
      <View className="flex-1 justify-center px-3">
        <Text className="text-base leading-5 text-gray-900" numberOfLines={2}>
          {place.name}
        </Text>
      </View>
      <View className="justify-center pr-3">
        <Pressable accessibilityLabel={`Add ${place.name}`} onPress={onAdd} className="h-10 w-10 items-center justify-center rounded-full bg-white active:opacity-70">
          <Ionicons name="add" size={22} color="#4B5563" />
        </Pressable>
      </View>
    </View>
  );
}
