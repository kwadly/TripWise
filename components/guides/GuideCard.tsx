import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Photo from "@/components/ui/Photo";
import { authorHandle, authorName, initials, type Guide } from "@/lib/types";

type Props = { guide: Guide; fullWidth?: boolean };

export default function GuideCard({ guide, fullWidth }: Props) {
  const name = authorName(guide.author);
  return (
    <Pressable
      onPress={() => router.push(`/guides/${guide.id}`)}
      accessibilityRole="button"
      accessibilityLabel={`${guide.title}, by ${name}`}
      className={`overflow-hidden rounded-[20px] bg-white ${fullWidth ? "mb-4 w-full" : "mr-3 w-[242px]"}`}
    >
      <View className="relative">
        <Photo uri={guide.cover_url} source={guide.cover_url || guide.author ? undefined : require("@/assets/images/mohammed-guide/deli-hero.jpg")} style={{ height: fullWidth ? 170 : 142, width: "100%" }} />
        {guide.placeCount != null && (
          <View className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1">
            <Text className="text-[10px] font-bold text-[#2f3a28]">
              {guide.placeCount} place{guide.placeCount === 1 ? "" : "s"}
            </Text>
          </View>
        )}
      </View>
      <View className="p-3.5">
        <Text numberOfLines={1} className="text-[14px] font-bold text-[#2f3a28]">
          {guide.title}
        </Text>
        <Text numberOfLines={1} className="mt-1 text-[12px] text-[#2f3a28]/65">
          {guide.destination}
        </Text>
        <Pressable
          disabled={!guide.author}
          onPress={() => guide.author && router.push(`/users/${guide.author.id}`)}
          className="mt-3 flex-row items-center border-t border-[#2f3a28]/10 pt-3"
        >
          <View className="mr-2 h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#dce2c9]">
            {guide.author?.avatar_url ? (
              <Photo uri={guide.author.avatar_url} style={{ width: 32, height: 32 }} />
            ) : (
              <Text className="text-[10px] font-bold text-[#2f3a28]">{initials(name)}</Text>
            )}
          </View>
          <View className="flex-1">
            <Text numberOfLines={1} className="text-[11px] font-bold text-[#2f3a28]">
              {name}
            </Text>
            <Text numberOfLines={1} className="text-[10px] text-[#2f3a28]/55">
              {authorHandle(guide.author)}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#65714d" />
        </Pressable>
      </View>
    </Pressable>
  );
}
