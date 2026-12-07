import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Pressable, ScrollView, Text, View } from "react-native";
import CountryMap from "@/components/maps/CountryMap";
import Photo from "@/components/ui/Photo";
import StateView from "@/components/ui/StateView";
import { WORLD, flagOf } from "@/lib/geo";
import GuideCard from "@/features/aya-user-profile/components/GuideCard";
import StatItem from "@/features/aya-user-profile/components/StatItem";
import { USER_TABS, useUserProfile } from "@/features/aya-user-profile/hooks/useUserProfile";

export default function UserProfileScreen() {
  const insets = useSafeAreaInsets();
  const { profile, guides, countries, tab, setTab } = useUserProfile();
  const user = profile.data;

  return (
    <View className="flex-1 bg-cream">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 18 }}>
        <View className="w-full overflow-hidden" style={{ height: 150 + insets.top }}>
          <CountryMap countries={countries.data} focus={WORLD} interactive={false} />
          <Pressable
            accessibilityLabel="Back"
            onPress={() => (router.canGoBack() ? router.back() : router.navigate("/home"))}
            className="absolute left-4 h-10 w-10 items-center justify-center rounded-full bg-white/90"
            style={{ top: insets.top + 12 }}
          >
            <Ionicons name="arrow-back" size={21} color="#2f3a28" />
          </Pressable>
        </View>

        <View className="-mt-3 rounded-t-3xl bg-cream px-4 pt-4">
          <StateView loading={profile.loading} error={profile.error} onRetry={profile.reload} />
          {user && (
            <>
              <View className="flex-row items-center">
                <View className="h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-pin/50">
                  {user.avatar_url ? (
                    <Photo uri={user.avatar_url} style={{ width: 48, height: 48 }} />
                  ) : (
                    <Feather name="user" size={22} color="#2f3a28" />
                  )}
                </View>
                <View className="ml-3 flex-1">
                  <Text className="text-sm font-bold text-ink">{user.full_name || "Traveler"}</Text>
                  {user.username && <Text className="mt-1 text-xs text-ink/60">@{user.username}</Text>}
                </View>
              </View>
              <View className="mt-5 flex-row">
                <StatItem value={String(guides.data?.length ?? 0)} label="GUIDES" />
                <StatItem value={String(countries.data?.length ?? 0)} label="COUNTRIES" />
              </View>
            </>
          )}

          <View className="mt-6 flex-row border-b border-ink/10">
            {USER_TABS.map((t) => (
              <Pressable key={t} onPress={() => setTab(t)} className="mr-6 items-center">
                <Text className={`pb-3 text-xs font-bold ${tab === t ? "text-ink" : "text-ink/50"}`}>{t}</Text>
                <View className={`h-[2px] w-full ${tab === t ? "bg-pin" : "bg-transparent"}`} />
              </Pressable>
            ))}
          </View>

          {tab === "Guides" && (
            <>
              <StateView
                loading={guides.loading}
                error={guides.error}
                onRetry={guides.reload}
                empty={!guides.loading && guides.data?.length === 0}
                emptyTitle="No guides published yet"
                icon="book-outline"
              />
              {guides.data?.map((guide) => <GuideCard key={guide.id} guide={guide} />)}
            </>
          )}

          {tab === "Countries" && (
            <>
              <StateView
                loading={countries.loading}
                error={countries.error}
                onRetry={countries.reload}
                empty={!countries.loading && countries.data?.length === 0}
                emptyTitle="No countries added yet"
                icon="earth-outline"
              />
              {countries.data?.map((c) => (
                <View key={c.code} className="flex-row items-center border-b border-ink/10 py-4">
                  <Text className="text-2xl">{flagOf(c.code)}</Text>
                  <Text className="ml-4 text-base text-ink">{c.name}</Text>
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
