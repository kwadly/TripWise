import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import type { PhotoCardItem } from "@/features/khaled-explore/types";

type Props = {
  items: PhotoCardItem[];
};

export default function PhotoCardRow({ items }: Props) {
  const router = useRouter();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-4">
      <View className="flex-row gap-3 px-4">
        {items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => item.route && router.push(item.route)}
            className="h-40 w-32 overflow-hidden rounded-2xl bg-gray-200 active:opacity-80"
          >
            <Image
              source={item.image}
              resizeMode="cover"
              style={{ width: 128, height: 160, backgroundColor: "#E5E7EB" }}
            />
            <View className="absolute bottom-0 left-0 right-0 top-0 items-center justify-end bg-black/25 px-2 pb-3">
              {item.subtitle && (
                <Text className="text-center text-sm text-white">{item.subtitle}</Text>
              )}
              <Text className="text-center text-base font-bold text-white">{item.title}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
