import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Photo from "@/components/ui/Photo";
import type { Profile } from "@/lib/types";

type Props = {
  profile: Profile | undefined;
  tripCount: number;
  guideCount: number;
  uploading: boolean;
  onEditAvatar: () => void;
  onLogOut: () => void;
};

export default function ProfileHeader({ profile, tripCount, guideCount, uploading, onEditAvatar, onLogOut }: Props) {
  return (
    <View>
      <View className="flex-row items-center">
        <Pressable accessibilityLabel="Change profile photo" onPress={onEditAvatar} disabled={uploading}>
          <View className="h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gray-200">
            {uploading ? (
              <ActivityIndicator color="#2f3a28" />
            ) : profile?.avatar_url ? (
              <Photo uri={profile.avatar_url} style={{ width: 48, height: 48 }} />
            ) : (
              <Ionicons name="person" size={26} color="#9CA3AF" />
            )}
          </View>
          <View className="absolute -bottom-1 -right-1 h-6 w-6 items-center justify-center rounded-full border-2 border-[#F5F3EE] bg-gray-100">
            <Ionicons name="camera" size={11} color="#374151" />
          </View>
        </Pressable>

        <View className="ml-4 flex-1">
          <Text className="text-lg font-bold text-gray-900">{profile?.full_name || "Traveler"}</Text>
          <Text className="text-base text-gray-500">{profile?.username ? `@${profile.username}` : " "}</Text>
        </View>
      </View>

      <View className="mt-4 flex-row items-center justify-between">
        <View className="flex-row gap-6">
          <View>
            <Text className="text-xl text-gray-500">{tripCount}</Text>
            <Text className="text-[11px] font-bold tracking-widest text-gray-500">TRIPS</Text>
          </View>
          <View>
            <Text className="text-xl text-gray-500">{guideCount}</Text>
            <Text className="text-[11px] font-bold tracking-widest text-gray-500">GUIDES</Text>
          </View>
        </View>

        <Pressable onPress={onLogOut} className="flex-row items-center rounded-full border border-gray-300 px-6 py-2.5 active:opacity-70">
          <Ionicons name="log-out-outline" size={22} color="#111827" />
          <Text className="ml-2 text-base font-bold text-gray-900">Log out</Text>
        </Pressable>
      </View>
    </View>
  );
}
