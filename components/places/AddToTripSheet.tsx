import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import StateView from "@/components/ui/StateView";
import { notify } from "@/components/ui/notify";
import { formatDayChip, formatRange, tripDays } from "@/lib/dates";
import type { Place, TripWithCount } from "@/lib/types";
import { useItineraryActions } from "@/hooks/useItinerary";
import { useTrips } from "@/hooks/useTrips";

type Props = { place: Place | null; onClose: () => void; tripId?: string };

export default function AddToTripSheet({ place, onClose, tripId }: Props) {
  const router = useRouter();
  const trips = useTrips();
  const { add, adding } = useItineraryActions();
  const [picked, setTrip] = useState<TripWithCount | null>(null);
  const trip = picked ?? (tripId ? trips.data?.find((t) => t.id === tripId) ?? null : null);

  const close = () => {
    setTrip(null);
    onClose();
  };

  async function addTo(day: string) {
    if (await add(day, place!, trip!.id)) {
      notify("Added to your trip", `${place!.name} is on ${formatDayChip(day)}.`);
      close();
    }
  }

  return (
    <Modal visible={!!place} transparent animationType="slide" onRequestClose={close}>
      <Pressable className="flex-1 bg-black/30" onPress={close} />
      <View className="max-h-[70%] rounded-t-3xl bg-cream px-5 pb-8 pt-4">
        <View className="mb-3 h-1 w-10 self-center rounded-full bg-ink/15" />
        <View className="mb-4 flex-row items-center">
          {picked && !tripId && (
            <Pressable onPress={() => setTrip(null)} hitSlop={8} className="mr-3">
              <Ionicons name="arrow-back" size={22} color="#2f3a28" />
            </Pressable>
          )}
          <Text numberOfLines={1} className="flex-1 text-xl font-bold text-ink">
            {trip ? "Pick a day" : `Add ${place?.name ?? ""}`}
          </Text>
          {adding && <ActivityIndicator color="#2f3a28" />}
        </View>

        <ScrollView>
          {!trip && (
            <>
              <StateView
                loading={trips.loading}
                error={trips.error}
                onRetry={trips.reload}
                empty={trips.data?.length === 0}
                emptyTitle="No trips yet"
                emptyText="Plan a trip first, then add places to it."
                icon="airplane-outline"
              />
              {trips.data?.length === 0 && (
                <Pressable
                  onPress={() => {
                    close();
                    router.push("/new-trip");
                  }}
                  className="self-center rounded-full bg-pin px-5 py-3"
                >
                  <Text className="font-bold text-ink">Plan a trip</Text>
                </Pressable>
              )}
              {trips.data?.map((t) => (
                <Pressable key={t.id} onPress={() => setTrip(t)} className="mb-2 flex-row items-center rounded-2xl bg-white px-4 py-3.5 active:opacity-70">
                  <Ionicons name="airplane" size={20} color="#2f3a28" />
                  <View className="ml-3 flex-1">
                    <Text className="text-base font-bold text-ink">Trip to {t.destination}</Text>
                    <Text className="text-sm text-gray-500">{formatRange(t.start_date, t.end_date)}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
                </Pressable>
              ))}
            </>
          )}
          {trip && (
            <View className="flex-row flex-wrap gap-2">
              {tripDays(trip.start_date, trip.end_date).map((day) => (
                <Pressable key={day} disabled={adding} onPress={() => addTo(day)} className="rounded-full bg-white px-5 py-3 active:bg-pin">
                  <Text className="text-base font-bold text-ink">{formatDayChip(day)}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}
