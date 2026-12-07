import { router } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StateView from "@/components/ui/StateView";
import { POPULAR_DESTINATIONS, useSearch } from "@/features/aya-search/hooks/useSearch";

function SuggestionRow({ title, subtitle, icon, onPress }: { title: string; subtitle?: string; icon: "user" | "place" | "recent"; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} className="min-h-[48px] flex-row items-center px-1 py-2 active:bg-pin/20">
      {icon === "user" ? (
        <Feather name="user" size={18} color="#2f3a28" />
      ) : icon === "recent" ? (
        <Feather name="clock" size={18} color="#2f3a28" />
      ) : (
        <View className="relative h-5 w-5 items-center justify-center">
          <Ionicons name="location-sharp" size={19} color="#2f3a28" />
          <View className="absolute top-[6px] h-[5px] w-[5px] rounded-full bg-pin" />
        </View>
      )}
      <View className="ml-4 flex-1">
        <Text className="text-sm font-medium text-ink">{title}</Text>
        {subtitle ? <Text className="mt-0.5 text-xs text-ink/60">{subtitle}</Text> : null}
      </View>
    </Pressable>
  );
}

export default function PlaceSearchScreen() {
  const insets = useSafeAreaInsets();
  const vm = useSearch();

  return (
    <View className="flex-1 bg-cream">
      <View className="w-full flex-1 px-5" style={{ paddingTop: insets.top + 12 }}>
        <View className="flex-row items-center">
          <Pressable accessibilityLabel="Back" hitSlop={8} onPress={() => (router.canGoBack() ? router.back() : router.navigate("/home"))} className="mr-3">
            <Ionicons name="arrow-back" size={24} color="#2f3a28" />
          </Pressable>
          <View className="h-12 flex-1 flex-row items-center rounded-xl bg-[#f3f4f5] px-3">
            <Feather name="search" size={18} color="#2f3a28" />
            <TextInput
              accessibilityLabel="Search destinations or people"
              autoFocus
              className="ml-2 h-full flex-1 text-sm text-ink"
              onChangeText={vm.setQuery}
                            placeholder="Search cities, countries or people"
              placeholderTextColor="#7b8076"
              returnKeyType="search"
              value={vm.query}
            />
            {vm.query.length > 0 && (
              <Pressable accessibilityLabel="Clear search" onPress={() => vm.setQuery("")} className="h-7 w-7 items-center justify-center rounded-full bg-[#e2e4e6]">
                <Feather name="x" size={17} color="#2f3a28" />
              </Pressable>
            )}
          </View>
        </View>

        <ScrollView className="mt-5 flex-1" keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 24 }}>
          {!vm.searching ? (
            <>
              {vm.recent.length > 0 && (
                <View className="mb-4">
                  <Text className="mb-3 text-xs font-bold text-ink">Recently searched</Text>
                  {vm.recent.map((r) => (
                    <SuggestionRow key={r.name} title={r.name} subtitle={r.subtitle} icon="recent" onPress={() => vm.open(r)} />
                  ))}
                </View>
              )}
              <Text className="mb-3 text-xs font-bold text-ink">Popular destinations</Text>
              {POPULAR_DESTINATIONS.map((p) => (
                <SuggestionRow key={p.name} title={p.name} subtitle={p.subtitle} icon="place" onPress={() => vm.open(p)} />
              ))}
            </>
          ) : (
            <>
              {(vm.people.data?.length ?? 0) > 0 && (
                <View className="mb-4">
                  <Text className="mb-3 text-xs font-bold text-ink">People</Text>
                  {vm.people.data!.map((u) => (
                    <SuggestionRow
                      key={u.id}
                      title={u.full_name || "Traveler"}
                      subtitle={u.username ? `@${u.username}` : undefined}
                      icon="user"
                      onPress={() => router.push(`/users/${u.id}`)}
                    />
                  ))}
                </View>
              )}
              <Text className="mb-1 text-xs font-bold text-ink">Destinations</Text>
              <StateView
                loading={vm.places.loading}
                error={vm.places.error}
                onRetry={vm.places.reload}
                empty={vm.places.data?.length === 0 && !vm.people.data?.length}
                emptyTitle="No cities, countries or people found"
                emptyText="Try a city or country name."
              />
              {vm.places.data?.map((d) => (
                <SuggestionRow key={`${d.name}-${d.subtitle}`} title={d.name} subtitle={d.subtitle} icon="place" onPress={() => vm.open(d)} />
              ))}
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}
