
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { Link, router } from 'expo-router';
import TripwiseLogo from '@/components/brand/TripwiseLogo';
import GuideCard from '@/components/guides/GuideCard';
import StateView from '@/components/ui/StateView';
import { formatRange, tripStatus } from '@/lib/dates';
import { useTrips } from '@/hooks/useTrips';
import { useGuides } from '@/features/mohammed-guide/hooks/useGuides';

const routes = [
  {
    title: 'Cairo, beyond the pyramids',
    place: 'Cairo, Egypt',
    detail: '3 stops · 1 day',
    image: 'https://images.unsplash.com/photo-1594808846629-d8db69293d63?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'A quiet day in Kyoto',
    place: 'Kyoto, Japan',
    detail: '3 stops · 1 day',
    image: 'https://images.unsplash.com/photo-1595894427194-998804656179?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Lisbon by tram and on foot',
    place: 'Lisbon, Portugal',
    detail: '3 stops · 1 day',
    image: 'https://images.unsplash.com/photo-1682447448492-682010151fc5?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Marrakech in the morning',
    place: 'Marrakech, Morocco',
    detail: '3 stops · 1 day',
    image: 'https://images.unsplash.com/photo-1628790892460-2beb0e371226?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Rome before the crowds',
    place: 'Rome, Italy',
    detail: '3 stops · 1 day',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Bali beyond the beach',
    place: 'Bali, Indonesia',
    detail: '3 stops · 1 day',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85',
  },
];

export default function HomeScreen() {
  const trips = useTrips();
  const guides = useGuides();
  const upcoming = (trips.data ?? []).filter((t) => tripStatus(t.start_date, t.end_date) !== 'Past trip');

  return (
    <View className="flex-1 bg-[#f5f3ee]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-4 pt-10">
          <View className="mb-4 flex-row items-center justify-between">
            <TripwiseLogo />
            <View className="flex-row items-center gap-3">
              <Link href="/search" asChild>
                <Pressable accessibilityRole="button" accessibilityLabel="Search destinations" className="h-10 w-10 items-center justify-center rounded-full bg-white">
                  <Text className="text-[22px] text-[#2f3a28]">⌕</Text>
                </Pressable>
              </Link>
            </View>
          </View>

          <View className="relative mb-6 h-[340px] overflow-hidden rounded-[28px] bg-[#2f3a28]">
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85' }}
              className="absolute h-full w-full opacity-80"
              resizeMode="cover"
            />
            <View className="absolute inset-0 bg-[#2f3a28]/35" />
            <View className="absolute bottom-5 left-5 right-5">
              <View className="mb-3 self-start rounded-full bg-[#f5f3ee]/20 px-3 py-1.5">
                <Text className="text-[10px] font-bold uppercase tracking-[1.5px] text-white">Tripwise field notes</Text>
              </View>
              <Text className="mb-4 max-w-[270px] text-[30px] font-bold leading-[36px] text-white">
                See more than the postcard.
              </Text>
              <Link href="/new-trip" asChild>
                <Pressable className="flex-row items-center self-start rounded-full bg-[#c1cb9c] px-5 py-3">
                  <Text className="mr-2 text-[13px] font-bold text-[#2f3a28]">Find your next place</Text>
                  <Text className="text-[15px] font-bold text-[#2f3a28]">→</Text>
                </Pressable>
              </Link>
            </View>
          </View>

          {upcoming.length > 0 && (
            <View className="mb-7">
              <View className="mb-3 flex-row items-end justify-between">
                <View>
                  <Text className="text-[19px] font-bold text-[#2f3a28]">Your trips</Text>
                  <Text className="mt-1 text-[12px] text-[#2f3a28]/65">Pick up where you left off</Text>
                </View>
                <Pressable onPress={() => router.navigate('/profile')} className="mb-0.5">
                  <Text className="text-[13px] font-bold text-[#2f3a28]">See all</Text>
                </Pressable>
              </View>

              {upcoming.slice(0, 3).map((trip) => (
                <Pressable
                  key={trip.id}
                  onPress={() => router.push(`/trip/${trip.id}/itinerary`)}
                  className="mb-2 flex-row items-center rounded-[18px] bg-white px-4 py-3.5"
                >
                  <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-[#e7ecd4]">
                    <Text className="text-[18px]">✈</Text>
                  </View>
                  <View className="flex-1">
                    <Text numberOfLines={1} className="text-[14px] font-bold text-[#2f3a28]">Trip to {trip.destination}</Text>
                    <Text className="mt-0.5 text-[12px] text-[#2f3a28]/65">{formatRange(trip.start_date, trip.end_date)} · {tripStatus(trip.start_date, trip.end_date)}</Text>
                  </View>
                  <Text className="text-[16px] text-[#65714d]">→</Text>
                </Pressable>
              ))}
            </View>
          )}

          <View className="mb-3 flex-row items-end justify-between">
            <View>
              <Text className="text-[19px] font-bold text-[#2f3a28]">Start with a good route</Text>
              <Text className="mt-1 text-[12px] text-[#2f3a28]/65">Three places, with room to make them yours</Text>
            </View>
            <Link href="/new-trip" asChild>
              <Pressable className="mb-0.5">
                <Text className="text-[13px] font-bold text-[#2f3a28]">See all</Text>
              </Pressable>
            </Link>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 8 }}>
            {routes.map((route) => (
              <Link href="/new-trip" asChild key={route.title}>
                <Pressable accessibilityRole="button" accessibilityLabel={`${route.title}, ${route.detail}`} className="mr-3 w-[214px] overflow-hidden rounded-[20px] bg-white">
                  <Image source={{ uri: route.image }} className="h-[142px] w-full" resizeMode="cover" />
                  <View className="p-3.5">
                    <Text numberOfLines={1} className="text-[14px] font-bold text-[#2f3a28]">{route.title}</Text>
                    <Text className="mt-1.5 text-[12px] text-[#2f3a28]/65">{route.place}</Text>
                    <Text className="mt-2 text-[10px] font-semibold uppercase tracking-[1px] text-[#65714d]">{route.detail}</Text>
                  </View>
                </Pressable>
              </Link>
            ))}
          </ScrollView>

          <View className="mb-3 mt-7 flex-row items-end justify-between">
            <View>
              <Text className="text-[19px] font-bold text-[#2f3a28]">Featured guides</Text>
              <Text className="mt-1 text-[12px] text-[#2f3a28]/65">Local favorites, shared by travelers</Text>
            </View>
            <Link href="/guides" asChild>
              <Pressable className="mb-0.5">
                <Text className="text-[13px] font-bold text-[#2f3a28]">See all</Text>
              </Pressable>
            </Link>
          </View>

          <StateView loading={guides.loading} error={guides.error} onRetry={guides.reload} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 8 }}>
            {guides.data?.map((guide) => <GuideCard key={guide.id} guide={guide} />)}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}
