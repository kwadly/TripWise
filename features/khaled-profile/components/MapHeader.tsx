import { Image, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function MapHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="overflow-hidden bg-[#e5e3df] px-3"
      style={{ height: 150 + insets.top, paddingTop: insets.top + 8 }}
    >
      <Image
        source={require("@/assets/images/khaled-profile/map-header.jpg")}
        resizeMode="contain"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transform: [{ scale: 3.1 }],
        }}
      />

      <View className="flex-row items-center justify-end">
        <Pressable className="rounded-full bg-gray-300 px-4 py-2.5 active:opacity-80">
          <Text className="text-base font-semibold text-gray-900">Add visited places</Text>
        </Pressable>
      </View>
    </View>
  );
}
