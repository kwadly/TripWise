import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { SAMPLE_TRIP_ID } from "@/constants/sampleIds";
import MapHeader from "@/features/khaled-profile/components/MapHeader";
import ProfileHeader from "@/features/khaled-profile/components/ProfileHeader";
import ProfileTabs from "@/features/khaled-profile/components/ProfileTabs";
import TripCard from "@/features/khaled-profile/components/TripCard";
import {
  PROFILE_TABS,
  SAMPLE_TRIP,
  SAMPLE_USER,
} from "@/features/khaled-profile/data/sampleProfile";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#F5F3EE]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <MapHeader />

        <View className="-mt-6 rounded-t-3xl bg-[#F5F3EE] px-3.5 pt-5">
          <ProfileHeader user={SAMPLE_USER} />
          <ProfileTabs tabs={PROFILE_TABS} activeTab="Trips" />
          <TripCard
            trip={SAMPLE_TRIP}
            onPress={() => router.push(`/trip/${SAMPLE_TRIP_ID}/itinerary`)}
          />
        </View>
      </ScrollView>
    </View>
  );
}
