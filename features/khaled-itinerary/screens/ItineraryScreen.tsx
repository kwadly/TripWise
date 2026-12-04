import { useState } from "react";
import { ScrollView, View } from "react-native";
import DayChips from "@/features/khaled-itinerary/components/DayChips";
import DaySection from "@/features/khaled-itinerary/components/DaySection";
import {
  SAMPLE_DAYS,
  SAMPLE_PLACES,
  SAMPLE_RECOMMENDED,
} from "@/features/khaled-itinerary/data/sampleItinerary";

export default function ItineraryScreen() {
  const [expandedId, setExpandedId] = useState(SAMPLE_DAYS[0].id);
  const [showRecommended, setShowRecommended] = useState(true);

  return (
    <View className="flex-1 bg-[#F5F3EE]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <DayChips days={SAMPLE_DAYS} activeId={expandedId} onSelect={setExpandedId} />

        {SAMPLE_DAYS.map((day, index) => (
          <DaySection
            key={day.id}
            day={day}
            showDivider={index > 0}
            isExpanded={day.id === expandedId}
            onExpand={() => setExpandedId(day.id)}
            places={index === 0 ? SAMPLE_PLACES : []}
            recommended={SAMPLE_RECOMMENDED}
            showRecommended={showRecommended}
            onToggleRecommended={() => setShowRecommended(!showRecommended)}
          />
        ))}

        <View className="h-10" />
      </ScrollView>
    </View>
  );
}
