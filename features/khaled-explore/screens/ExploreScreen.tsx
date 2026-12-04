import { ScrollView, Text, View } from "react-native";
import SearchBar from "@/features/khaled-explore/components/SearchBar";
import CategoryGrid from "@/features/khaled-explore/components/CategoryGrid";
import ListingRow from "@/features/khaled-explore/components/ListingRow";
import PhotoCardRow from "@/features/khaled-explore/components/PhotoCardRow";
import {
  SAMPLE_CATEGORIES,
  SAMPLE_FEATURED_LISTING,
  SAMPLE_MORE_LISTINGS,
  SAMPLE_MULTI_CITY_STOPS,
  SAMPLE_POPULAR_LISTINGS,
  SAMPLE_TOP_SEARCHES,
} from "@/features/khaled-explore/data/sampleExplore";

export default function ExploreScreen() {
  return (
    <View className="flex-1 bg-[#F5F3EE]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pb-2">
          <SearchBar defaultValue="New York City" />

          <CategoryGrid categories={SAMPLE_CATEGORIES} />

          <View className="mt-6 h-px bg-gray-200" />

          <ListingRow listing={SAMPLE_FEATURED_LISTING} />

          <Text className="mt-6 text-2xl font-bold text-gray-900">Top searches</Text>
          <View className="mt-4">
            <PhotoCardRow items={SAMPLE_TOP_SEARCHES} />
          </View>

          <View className="mt-6 h-px bg-gray-200" />

          {SAMPLE_POPULAR_LISTINGS.map((listing) => (
            <ListingRow key={listing.id} listing={listing} />
          ))}

          <Text className="mt-6 text-2xl font-bold text-gray-900">Multi-city stops</Text>
          <View className="mb-6 mt-4">
            <PhotoCardRow items={SAMPLE_MULTI_CITY_STOPS} />
          </View>

          <View className="h-px bg-gray-200" />

          {SAMPLE_MORE_LISTINGS.map((listing) => (
            <ListingRow key={listing.id} listing={listing} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
