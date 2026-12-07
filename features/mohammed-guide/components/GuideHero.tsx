import { Text, View } from "react-native";
import Photo from "@/components/ui/Photo";

type Props = {
  title: string;
  cover: string | null;
  official: boolean;
};

export default function GuideHero({ title, cover, official }: Props) {
  return (
    <View className="h-64 justify-end bg-pin">
      <View className="absolute h-full w-full">
        <Photo uri={cover} source={cover || !official ? undefined : require("@/assets/images/mohammed-guide/deli-hero.jpg")} style={{ width: "100%", height: "100%" }} />
      </View>
      <View className="absolute h-full w-full bg-black/20" />
      <View className="bg-ink/80 px-4 py-4">
        <Text className="text-3xl font-bold text-white">{title}</Text>
      </View>
    </View>
  );
}
