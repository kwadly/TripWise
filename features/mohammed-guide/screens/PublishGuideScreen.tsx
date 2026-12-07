import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { errorMessage } from "@/lib/errors";
import { hasErrors, validateGuide, type Errors } from "@/lib/validation";
import { useCurrentTrip, useTripId } from "@/hooks/useTrips";
import { usePublishGuide } from "@/features/mohammed-guide/hooks/useGuides";

export default function PublishGuideScreen() {
  const tripId = useTripId();
  const trip = useCurrentTrip();
  const publish = usePublishGuide(tripId);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Errors<"title" | "description" | "photo">>({});
  const [formError, setFormError] = useState<string | null>(null);

  const submit = async () => {
    const found = validateGuide({ title, description, photo: publish.photo });
    setErrors(found);
    setFormError(null);
    if (hasErrors(found)) return;
    try {
      const id = await publish.publish(title, description);
      router.dismiss();
      router.push(`/guides/${id}`);
    } catch (e) {
      setFormError(errorMessage(e));
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={["top", "bottom"]}>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View className="flex-row items-center px-4 py-4">
          <View className="w-16" />
          <Text className="flex-1 text-center text-lg font-bold text-ink">Publish as guide</Text>
          <Pressable className="w-16 items-end" onPress={() => router.back()} hitSlop={8}>
            <Text className="text-base text-gray-500">Cancel</Text>
          </Pressable>
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16 }}>
          <Text className="mb-6 text-base text-gray-600">
            Share your {trip.data?.destination ?? ""} itinerary so other travelers can use it. Everyone with an account will see it.
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Upload a photo from your trip"
            onPress={async () => (await publish.choosePhoto(), setErrors((e) => ({ ...e, photo: undefined })))}
            className={`mb-1.5 h-44 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed ${errors.photo ? "border-red-400" : "border-ink/20"} bg-white`}
          >
            {publish.photo ? (
              <Image source={{ uri: publish.photo.uri }} className="h-full w-full" resizeMode="cover" />
            ) : (
              <>
                <Ionicons name="image-outline" size={32} color="#6B7280" />
                <Text className="mt-2 font-bold text-ink">Upload a photo from your trip</Text>
                <Text className="mt-1 text-sm text-gray-500">This becomes the guide&apos;s cover</Text>
              </>
            )}
          </Pressable>
          {publish.photo && (
            <Pressable onPress={publish.choosePhoto} hitSlop={8} className="mb-1 self-end">
              <Text className="text-sm font-semibold text-ink">Change photo</Text>
            </Pressable>
          )}
          {errors.photo && <Text className="mb-1.5 text-sm text-red-600">{errors.photo}</Text>}
          <View className="mb-4" />
          <FormField label="Title" value={title} onChangeText={(t) => (setTitle(t), setErrors((e) => ({ ...e, title: undefined })))} error={errors.title} placeholder={`e.g. 4 days in ${trip.data?.destination ?? "the city"}`} maxLength={90} />
          <FormField label="Description" value={description} onChangeText={(t) => (setDescription(t), setErrors((e) => ({ ...e, description: undefined })))} error={errors.description} placeholder="What makes this route special?" multiline numberOfLines={4} style={{ minHeight: 110, textAlignVertical: "top" }} maxLength={500} />
          {formError && <Text className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</Text>}
        </ScrollView>
        <View className="px-4 pb-2">
          <PrimaryButton label="Publish guide" onPress={submit} loading={publish.publishing} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
