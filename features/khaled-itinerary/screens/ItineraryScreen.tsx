import { ScrollView, View } from "react-native";
import StateView from "@/components/ui/StateView";
import DayChips from "@/features/khaled-itinerary/components/DayChips";
import DaySection from "@/features/khaled-itinerary/components/DaySection";
import { useItineraryView } from "@/features/khaled-itinerary/hooks/useItineraryView";

export default function ItineraryScreen() {
  const vm = useItineraryView();
  let counter = 0;

  return (
    <View className="flex-1 bg-[#F5F3EE]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <StateView loading={vm.loading} error={vm.error} onRetry={vm.retry} />
        <DayChips days={vm.days} activeId={vm.expanded} onSelect={vm.setExpanded} />

        {vm.days.map((day, index) => {
          const startIndex = counter;
          counter += day.items.length;
          return (
            <DaySection
              key={day.date}
              tripId={vm.tripId}
              day={day}
              startIndex={startIndex}
              showDivider={index > 0}
              isExpanded={day.date === vm.expanded}
              onExpand={() => vm.setExpanded(day.date)}
              onRemove={vm.removeItem}
              recommended={vm.recommended}
              recommendedLoading={vm.recommendedLoading}
              showRecommended={vm.showRecommended}
              onToggleRecommended={vm.toggleRecommended}
              onAddRecommended={(place) => vm.addPlace(day.date, place)}
            />
          );
        })}

        <View className="h-10" />
      </ScrollView>
    </View>
  );
}
