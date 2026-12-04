import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ProfileUser } from "@/features/khaled-profile/types";

type Props = {
  user: ProfileUser;
};

export default function ProfileHeader({ user }: Props) {
  return (
    <View>
      <View className="flex-row items-center">
        <View>
          <View className="h-12 w-12 items-center justify-center rounded-full bg-gray-200">
            <Ionicons name="person" size={26} color="#9CA3AF" />
          </View>
          <View className="absolute -bottom-1 -right-1 h-6 w-6 items-center justify-center rounded-full border-2 border-[#F5F3EE] bg-gray-100">
            <Ionicons name="pencil" size={11} color="#374151" />
          </View>
        </View>

        <View className="ml-4 flex-1">
          <Text className="text-lg font-bold text-gray-900">{user.name}</Text>
          <Text className="text-base text-gray-500">{user.handle}</Text>
        </View>

        <Pressable className="p-2">
          <Ionicons name="ellipsis-horizontal" size={24} color="#111827" />
        </Pressable>
      </View>

      <View className="mt-4 flex-row items-center justify-between">
        <View className="flex-row gap-6">
          <View>
            <Text className="text-xl text-gray-500">{user.followers}</Text>
            <Text className="text-[11px] font-bold tracking-widest text-gray-500">FOLLOWERS</Text>
          </View>
          <View>
            <Text className="text-xl text-gray-500">{user.following}</Text>
            <Text className="text-[11px] font-bold tracking-widest text-gray-500">FOLLOWING</Text>
          </View>
        </View>

        <Pressable className="flex-row items-center rounded-full border border-gray-300 px-6 py-2.5 active:opacity-70">
          <Ionicons name="arrow-redo" size={22} color="#111827" />
          <Text className="ml-2 text-base font-bold text-gray-900">Share</Text>
        </Pressable>
      </View>
    </View>
  );
}
