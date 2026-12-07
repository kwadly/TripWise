import { Pressable, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
};

export default function SearchBar({ value, onChange, placeholder }: Props) {
  return (
    <View className="mt-4 flex-row items-center rounded-2xl bg-white px-4 py-3.5">
      <Ionicons name="search" size={22} color="#6B7280" />
      <TextInput
        value={value}
        onChangeText={onChange}
        className="ml-3 flex-1 text-lg text-gray-900"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        returnKeyType="search"
      />
      {value.length > 0 && (
        <Pressable accessibilityLabel="Clear search" hitSlop={8} onPress={() => onChange("")}>
          <Ionicons name="close-circle" size={20} color="#9CA3AF" />
        </Pressable>
      )}
    </View>
  );
}
