import { Feather } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import StateView from "@/components/ui/StateView";
import { flagOf, worldShare } from "@/lib/geo";
import type { VisitedCountry } from "@/lib/types";

type Props = {
  query: { data?: VisitedCountry[]; loading: boolean; error: Error | null; reload: () => void };
  adding?: string;
  onAdd: () => void;
  onFocus: (country: VisitedCountry) => void;
  onRemove: (country: VisitedCountry) => void;
};

export default function VisitSummary({ query, adding, onAdd, onFocus, onRemove }: Props) {
  const countries = query.data ?? [];

  return (
    <View className="w-full bg-background px-5 pb-5 pt-5">
      <View className="flex-row items-center">
        <View className="mr-8">
          <Text className="text-2xl font-bold text-ink">{countries.length}</Text>
          <Text className="mt-1 text-[9px] font-bold tracking-[2px] text-ink/65">COUNTRIES</Text>
        </View>
        <View>
          <Text className="text-2xl font-bold text-ink">{worldShare(countries.length)}%</Text>
          <Text className="mt-1 text-[9px] font-bold tracking-[2px] text-ink/65">OF THE WORLD</Text>
        </View>
      </View>

      <StateView loading={query.loading} error={query.error} onRetry={query.reload} />
      {!query.loading && !query.error && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 grow-0" contentContainerStyle={{ gap: 8 }}>
          {adding && (
            <View className="flex-row items-center rounded-full bg-white px-3 py-2">
              <ActivityIndicator size="small" color="#2f3a28" />
              <Text className="ml-2 text-sm text-ink">Adding {adding}…</Text>
            </View>
          )}
          {countries.length === 0 && !adding && <Text className="py-2 text-sm text-ink/60">No countries yet. Add the places you've been.</Text>}
          {countries.map((c) => (
            <Pressable
              key={c.code}
              accessibilityLabel={`Show ${c.name} on the map`}
              onPress={() => onFocus(c)}
              className="flex-row items-center rounded-full bg-white py-2 pl-3 pr-2 active:opacity-70"
            >
              <Text className="text-base">{flagOf(c.code)}</Text>
              <Text className="ml-2 text-sm font-semibold text-ink">{c.name}</Text>
              <Pressable accessibilityLabel={`Remove ${c.name}`} hitSlop={8} onPress={() => onRemove(c)} className="ml-2">
                <Feather name="x" size={16} color="#747b7d" />
              </Pressable>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <Pressable
        accessibilityRole="button"
        className="mt-5 flex-row items-center justify-center rounded-full bg-pin px-4 py-4 active:opacity-80"
        onPress={onAdd}
      >
        <Feather name="map-pin" size={18} color="#2f3a28" />
        <Text className="ml-2 text-sm font-bold text-ink">Add visited places</Text>
      </Pressable>
    </View>
  );
}
