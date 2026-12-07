import { Pressable, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import Photo from '@/components/ui/Photo';
import type { Guide } from '@/lib/types';

type Props = { guide: Guide };

export default function GuideCard({ guide }: Props) {
  return (
    <Pressable onPress={() => router.push(`/guides/${guide.id}`)} className="flex-row items-center border-b border-ink/10 py-4 active:opacity-70">
      <View className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-lg">
        <Photo uri={guide.cover_url} style={{ width: '100%', height: '100%' }} icon="book-outline" />
      </View>
      <View className="ml-4 flex-1">
        <Text className="text-base text-ink">{guide.title}</Text>
        <View className="mt-1 flex-row items-center">
          <Feather name="map-pin" size={14} color="#2f3a28" />
          <Text className="ml-1 text-xs text-ink/65">
            {guide.placeCount ?? 0} places · {guide.destination}
          </Text>
        </View>
      </View>
      <Feather name="corner-up-right" size={19} color="#2f3a28" />
    </Pressable>
  );
}
