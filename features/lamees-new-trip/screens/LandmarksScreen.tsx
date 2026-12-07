import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import Photo from '@/components/ui/Photo';
import StateView from '@/components/ui/StateView';
import { notify } from '@/components/ui/notify';
import { formatRange } from '@/lib/dates';
import { errorMessage } from '@/lib/errors';
import type { Place } from '@/lib/types';
import { usePlaceSearch } from '@/hooks/usePlaces';
import StepHeader from '@/features/lamees-new-trip/components/StepHeader';
import { useFinishTrip } from '@/features/lamees-new-trip/hooks/useNewTrip';

export default function LandmarksScreen() {
  const { params, finish, saving } = useFinishTrip();
  const highlights = usePlaceSearch(`top attractions in ${params.destination}`, { near: params.location });
  const [selected, setSelected] = useState<Place[]>([]);
  const places = highlights.data ?? [];
  const allSelected = places.length > 0 && selected.length === places.length;

  const togglePlace = (place: Place) =>
    setSelected((current) =>
      current.some((p) => p.id === place.id) ? current.filter((p) => p.id !== place.id) : [...current, place],
    );

  const create = async () => {
    try {
      const trip = await finish(selected);
      router.dismissAll();
      router.replace(`/trip/${trip.id}/itinerary`);
    } catch (e) {
      notify("Couldn't create your trip", errorMessage(e));
    }
  };

  return (
    <View className="flex-1 bg-[#f5f3ee]">
      <StepHeader step={3} />

      <View className="px-5 pb-4">
        <View className="mb-2 self-start flex-row items-center rounded-full bg-[#e7ecd4] px-3 py-1.5">
          <Text className="text-[11px] font-semibold text-[#2f3a28]">
            📍 {params.destination} · {params.start && params.end ? formatRange(params.start, params.end) : ''}
          </Text>
        </View>
        <Text className="text-[25px] font-bold text-[#2f3a28]">Choose your highlights</Text>
        <Text className="mt-1 text-[13px] text-[#2f3a28]/65">We'll spread them across your days. You can skip this.</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 14 }}>
        <StateView loading={highlights.loading} error={highlights.error} onRetry={highlights.reload} empty={!highlights.loading && !highlights.error && places.length === 0} emptyTitle="No highlights found" emptyText="You can still create the trip and add places later." />
        {places.map((place) => {
          const active = selected.some((p) => p.id === place.id);
          return (
            <Pressable
              key={place.id}
              onPress={() => togglePlace(place)}
              className={`mb-2.5 flex-row items-center rounded-[20px] border bg-white px-3 py-2.5 ${active ? 'border-[#c1cb9c]' : 'border-[#2f3a28]/[0.06]'}`}
            >
              <View className="mr-3">
                <Photo uri={place.photoUrl} style={{ width: 64, height: 64, borderRadius: 14 }} />
              </View>
              <View className="flex-1 py-1">
                <Text numberOfLines={1} className="text-[13px] font-bold text-[#2f3a28]">{place.name}</Text>
                <Text numberOfLines={2} className="mt-1 text-[11px] leading-[15px] text-[#2f3a28]/65">
                  {[place.category, place.rating ? `★ ${place.rating.toFixed(1)}` : null].filter(Boolean).join(' · ')}
                </Text>
              </View>
              <View className={`ml-2 h-[22px] w-[22px] items-center justify-center rounded-full border-2 ${active ? 'border-[#2f3a28] bg-[#c1cb9c]' : 'border-[#879080] bg-white'}`}>
                {active ? <Text className="text-[12px] font-bold text-[#2f3a28]">✓</Text> : null}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <View className="flex-row items-center justify-between px-5 pb-2">
        <Text className="text-[12px] font-medium text-[#2f3a28]/65">
          {selected.length ? `${selected.length} place${selected.length === 1 ? '' : 's'} selected` : 'No places selected'}
        </Text>
        {places.length > 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={() => setSelected(allSelected ? [] : places)}
            className="rounded-full bg-[#e7ecd4] px-4 py-2"
          >
            <Text className="text-[11px] font-bold text-[#2f3a28]">{allSelected ? 'Clear all' : 'Select all'}</Text>
          </Pressable>
        )}
      </View>

      <View className="border-t border-[#2f3a28]/[0.06] bg-[#f5f3ee] px-5 pb-6 pt-4">
        <Pressable
          accessibilityRole="button"
          disabled={saving}
          onPress={create}
          className={`h-[54px] flex-row items-center justify-center rounded-full ${saving ? 'bg-[#c1cb9c]/55' : 'bg-[#c1cb9c]'}`}
        >
          <Text className="text-[14px] font-bold text-[#2f3a28]">
            {saving ? 'Creating your trip…' : selected.length ? `Create trip · ${selected.length} places` : 'Create trip'}
          </Text>
          {!saving && <Text className="ml-2 text-[16px] font-bold text-[#2f3a28]">→</Text>}
        </Pressable>
      </View>
    </View>
  );
}
