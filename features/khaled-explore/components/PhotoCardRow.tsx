import { Pressable, ScrollView, Text, View } from "react-native";
import Photo from "@/components/ui/Photo";
import type { Place } from "@/lib/types";

type Props = {
  places: Place[];
  onPress: (place: Place) => void;
};

export default function PhotoCardRow({ places, onPress }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-4">
      <View className="flex-row gap-3 px-4">
        {places.map((place) => (
          <Pressable key={place.id} onPress={() => onPress(place)} className="h-40 w-32 overflow-hidden rounded-2xl bg-gray-200 active:opacity-80">
            <Photo uri={place.photoUrl} style={{ width: 128, height: 160 }} />
            <View className="absolute bottom-0 left-0 right-0 top-0 items-center justify-end bg-black/25 px-2 pb-3">
              <Text numberOfLines={2} className="text-center text-base font-bold text-white">
                {place.name}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
