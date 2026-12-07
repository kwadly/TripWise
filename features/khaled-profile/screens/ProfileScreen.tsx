import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import GuideCard from "@/components/guides/GuideCard";
import StateView from "@/components/ui/StateView";
import MapHeader from "@/features/khaled-profile/components/MapHeader";
import ProfileHeader from "@/features/khaled-profile/components/ProfileHeader";
import ProfileTabs from "@/features/khaled-profile/components/ProfileTabs";
import TripCard from "@/features/khaled-profile/components/TripCard";
import { PROFILE_TABS, useProfileScreen } from "@/features/khaled-profile/hooks/useProfileScreen";
import SavedPlacesList from "@/features/aya-saved/components/SavedPlacesList";

export default function ProfileScreen() {
  const router = useRouter();
  const vm = useProfileScreen();
  const trips = vm.trips.data ?? [];
  const guides = vm.guides.data ?? [];

  return (
    <View className="flex-1 bg-[#F5F3EE]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <MapHeader />

        <View className="-mt-6 rounded-t-3xl bg-[#F5F3EE] px-3.5 pb-8 pt-5">
          <ProfileHeader
            profile={vm.profile.data}
            tripCount={trips.length}
            guideCount={guides.length}
            uploading={vm.uploading}
            onEditAvatar={vm.changeAvatar}
            onLogOut={vm.logOut}
          />
          <ProfileTabs tabs={PROFILE_TABS} activeTab={vm.tab} onChange={vm.setTab} />

          {vm.tab === "Trips" && (
            <>
              <StateView loading={vm.trips.loading} error={vm.trips.error} onRetry={vm.trips.reload} empty={trips.length === 0 && !vm.trips.loading} emptyTitle="No trips yet" emptyText="Tap + below to plan your first trip." icon="airplane-outline" />
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} onPress={() => router.push(`/trip/${trip.id}/itinerary`)} />
              ))}
            </>
          )}

          {vm.tab === "Guides" && (
            <View className="mt-5">
              <StateView loading={vm.guides.loading} error={vm.guides.error} onRetry={vm.guides.reload} empty={guides.length === 0 && !vm.guides.loading} emptyTitle="No guides yet" emptyText="Open a trip and tap the share arrow to publish it as a guide." icon="book-outline" />
              {guides.map((g) => (
                <GuideCard key={g.id} guide={g} fullWidth />
              ))}
              <Pressable onPress={() => router.push("/guides")} className="mt-1 self-center py-2">
                <Text className="font-bold text-ink">Browse all guides</Text>
              </Pressable>
            </View>
          )}

          {vm.tab === "Saved" && <SavedPlacesList />}
        </View>
      </ScrollView>
    </View>
  );
}
