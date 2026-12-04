import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  tabs: string[];
  activeTab: string;
};

export default function ProfileTabs({ tabs, activeTab }: Props) {
  return (
    <View className="mt-5 flex-row items-center justify-between border-b border-gray-200">
      <View className="flex-row">
        {tabs.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <View
              key={tab}
              className={`mr-7 border-b-2 pb-3 ${
                isActive ? "border-[#2f3a28]" : "border-transparent"
              }`}
            >
              <Text
                className={`text-lg font-bold ${isActive ? "text-[#2f3a28]" : "text-gray-500"}`}
              >
                {tab}
              </Text>
            </View>
          );
        })}
      </View>

      <View className="flex-row gap-5 pb-3">
        <Ionicons name="time-outline" size={26} color="#4B5563" />
        <Ionicons name="swap-vertical" size={26} color="#4B5563" />
      </View>
    </View>
  );
}
