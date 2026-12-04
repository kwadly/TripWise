import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GuideHeader from "@/features/mohammed-guide/components/GuideHeader";
import GuideHero from "@/features/mohammed-guide/components/GuideHero";
import GuideIntro from "@/features/mohammed-guide/components/GuideIntro";
import PlaceCard from "@/features/mohammed-guide/components/PlaceCard";
import { PLACES } from "@/features/mohammed-guide/data/mockPlaces";

const TITLE = "The 50 best delis in New York City";

export default function GuideScreen() {
  return (
    <SafeAreaView className="flex-1 bg-cream" edges={["top", "bottom"]}>
      <GuideHeader title={TITLE} />

      <View className="flex-1">
        <ScrollView contentContainerClassName="pb-6">
          <GuideHero title={TITLE} />
          <GuideIntro />
          {PLACES.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}