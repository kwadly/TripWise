import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import Photo from "@/components/ui/Photo";
import type { Place } from "@/lib/types";

type Props = {
  place: Place;
  saved?: boolean;
  onToggleSave?: () => void;
  onAdd?: () => void;
  added?: boolean;
};

export default function PlaceRow({ place, saved, onToggleSave, onAdd, added }: Props) {
  return (
    <View className="flex-row items-center border-b border-ink/5 py-3">
      <Photo uri={place.photoUrl} style={{ width: 64, height: 64, borderRadius: 14 }} icon="location-outline" />
      <View className="ml-3 flex-1">
        <Text numberOfLines={1} className="text-base font-bold text-ink">
          {place.name}
        </Text>
        <View className="mt-1 flex-row items-center">
          {place.rating != null && (
            <>
              <Ionicons name="star" size={13} color="#E8A33D" />
              <Text className="ml-1 mr-2 text-sm text-gray-600">{place.rating.toFixed(1)}</Text>
            </>
          )}
          {place.category && (
            <Text numberOfLines={1} className="flex-1 text-sm text-gray-500">
              {place.category}
            </Text>
          )}
        </View>
        {place.address && (
          <Text numberOfLines={1} className="mt-0.5 text-xs text-gray-400">
            {place.address}
          </Text>
        )}
      </View>
      {onToggleSave && (
        <Pressable accessibilityLabel={saved ? "Remove from saved" : "Save place"} hitSlop={8} onPress={onToggleSave} className="ml-2 p-1.5">
          <Ionicons name={saved ? "heart" : "heart-outline"} size={24} color={saved ? "#D9534F" : "#6B7280"} />
        </Pressable>
      )}
      {onAdd && (
        <Pressable
          accessibilityLabel="Add to trip"
          onPress={onAdd}
          disabled={added}
          className={`ml-1 h-10 w-10 items-center justify-center rounded-full ${added ? "bg-pin" : "bg-white"} active:opacity-70`}
        >
          <Ionicons name={added ? "checkmark" : "add"} size={22} color="#2f3a28" />
        </Pressable>
      )}
    </View>
  );
}
