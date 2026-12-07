import { useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import AddToTripSheet from "@/components/places/AddToTripSheet";
import StateView from "@/components/ui/StateView";
import type { GuidePlace, Place } from "@/lib/types";
import GuideHeader from "@/features/mohammed-guide/components/GuideHeader";
import GuideHero from "@/features/mohammed-guide/components/GuideHero";
import GuideIntro from "@/features/mohammed-guide/components/GuideIntro";
import PlaceCard from "@/features/mohammed-guide/components/PlaceCard";
import { useAuth } from "@/hooks/useAuth";
import { removeGuide, useGuide } from "@/features/mohammed-guide/hooks/useGuides";

const toPlace = (p: GuidePlace): Place | null =>
  p.latitude == null || p.longitude == null
    ? null
    : {
        id: p.place_id ?? `guide-${p.id}`,
        name: p.name,
        address: null,
        category: p.category,
        latitude: p.latitude,
        longitude: p.longitude,
        rating: null,
        photoUrl: p.photo_url,
      };

export default function GuideScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const guide = useGuide(id);
  const [selected, setSelected] = useState<Place | null>(null);
  const userId = useAuth().session?.user.id;
  const mine = !!userId && guide.data?.author?.id === userId;

  const onDelete = async () => {
    if (!(await removeGuide(id))) return;
    if (router.canGoBack()) router.back();
    else router.navigate("/profile");
  };

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={["top", "bottom"]}>
      <GuideHeader title={guide.data?.title ?? ""} onDelete={mine ? onDelete : undefined} />
      <View className="flex-1">
        <StateView loading={guide.loading} error={guide.error} onRetry={guide.reload} />
        {guide.data && (
          <ScrollView contentContainerClassName="pb-6">
            <GuideHero title={guide.data.title} cover={guide.data.cover_url} official={!guide.data.author} />
            <GuideIntro description={guide.data.description} destination={guide.data.destination} author={guide.data.author} />
            {guide.data.places.map((place) => {
              const asPlace = toPlace(place);
              return <PlaceCard key={place.id} place={place} onAdd={asPlace ? () => setSelected(asPlace) : undefined} />;
            })}
          </ScrollView>
        )}
      </View>
      <AddToTripSheet place={selected} onClose={() => setSelected(null)} />
    </SafeAreaView>
  );
}
