import { Pressable, Text, View } from "react-native";
import type { Category } from "@/features/khaled-explore/types";

type Props = {
  categories: Category[];
};

export default function CategoryGrid({ categories }: Props) {
  return (
    <View>
      <View className="mt-6 flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-gray-900">Categories</Text>
        <Pressable className="active:opacity-60">
          <Text className="text-base font-bold text-gray-900">See all</Text>
        </Pressable>
      </View>

      <View className="mt-4 flex-row flex-wrap justify-between gap-y-3">
        {categories.map((category) => (
          <Pressable
            key={category.id}
            className="w-[48.5%] flex-row items-center rounded-2xl bg-white px-4 py-4 active:opacity-70"
          >
            <Text className="text-2xl">{category.emoji}</Text>
            <Text className="ml-3 text-lg text-gray-900">{category.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
