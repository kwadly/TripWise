import { Pressable, Text, View } from "react-native";
import type { Category } from "@/features/khaled-explore/types";

type Props = {
  categories: Category[];
  activeId?: string;
  onPick: (category: Category) => void;
};

export default function CategoryGrid({ categories, activeId, onPick }: Props) {
  return (
    <View>
      <Text className="mt-6 text-2xl font-bold text-gray-900">Categories</Text>
      <View className="mt-4 flex-row flex-wrap justify-between gap-y-3">
        {categories.map((category) => (
          <Pressable
            key={category.id}
            onPress={() => onPick(category)}
            className={`w-[48.5%] flex-row items-center rounded-2xl px-4 py-4 active:opacity-70 ${activeId === category.id ? "bg-pin" : "bg-white"}`}
          >
            <Text className="text-2xl">{category.emoji}</Text>
            <Text className="ml-3 text-lg text-gray-900">{category.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
