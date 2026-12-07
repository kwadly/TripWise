import { Pressable, Text, View } from "react-native";

type Props<T extends string> = {
  tabs: readonly T[];
  activeTab: T;
  onChange: (tab: T) => void;
};

export default function ProfileTabs<T extends string>({ tabs, activeTab, onChange }: Props<T>) {
  return (
    <View className="mt-5 flex-row border-b border-gray-200">
      {tabs.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            onPress={() => onChange(tab)}
            className={`mr-7 border-b-2 pb-3 ${isActive ? "border-[#2f3a28]" : "border-transparent"}`}
          >
            <Text className={`text-lg font-bold ${isActive ? "text-[#2f3a28]" : "text-gray-500"}`}>{tab}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
