import { TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  defaultValue?: string;
};

export default function SearchBar({ defaultValue }: Props) {
  return (
    <View className="mt-4 flex-row items-center rounded-2xl bg-white px-4 py-3.5">
      <Ionicons name="search" size={22} color="#4B5563" />
      <TextInput
        className="ml-3 flex-1 text-lg text-gray-900"
        defaultValue={defaultValue}
        placeholder="Search places"
        placeholderTextColor="#9CA3AF"
        returnKeyType="search"
      />
    </View>
  );
}
