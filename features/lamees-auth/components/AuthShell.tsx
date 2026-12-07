import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TripwiseLogo from "@/components/brand/TripwiseLogo";

type Props = { title: string; subtitle: string; children: ReactNode; footer: ReactNode };

export default function AuthShell({ title, subtitle, children, footer }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView className="flex-1 bg-cream" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + 32, paddingBottom: insets.bottom + 24 }}>
        <View className="flex-1 px-6">
          <TripwiseLogo />
          <Text className="mt-10 text-[30px] font-bold leading-[36px] text-ink">{title}</Text>
          <Text className="mb-8 mt-2 text-[15px] text-ink/65">{subtitle}</Text>
          {children}
        </View>
        <View className="items-center px-6 pt-6">{footer}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
