import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { authorName, type Author } from "@/lib/types";

type Props = { description: string; destination: string; author: Author | null };

export default function GuideIntro({ description, destination, author }: Props) {
  return (
    <View className="px-4 py-6">
      <Pressable disabled={!author} onPress={() => author && router.push(`/users/${author.id}`)}>
        <Text className="text-sm font-bold uppercase tracking-widest text-ink/60">
          {destination} · by {authorName(author)}
        </Text>
      </Pressable>
      {description ? <Text className="mt-3 text-base leading-7 text-ink">{description}</Text> : null}
    </View>
  );
}
