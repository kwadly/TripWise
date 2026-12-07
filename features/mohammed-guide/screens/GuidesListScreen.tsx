import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GuideCard from "@/components/guides/GuideCard";
import StateView from "@/components/ui/StateView";
import GuideHeader from "@/features/mohammed-guide/components/GuideHeader";
import { useGuides } from "@/features/mohammed-guide/hooks/useGuides";

export default function GuidesListScreen() {
  const guides = useGuides();
  return (
    <SafeAreaView className="flex-1 bg-cream" edges={["top"]}>
      <GuideHeader title="Travel guides" />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <StateView
          loading={guides.loading}
          error={guides.error}
          onRetry={guides.reload}
          empty={guides.data?.length === 0}
          emptyTitle="No guides yet"
          emptyText="Publish one of your trips to share it here."
          icon="book-outline"
        />
        {guides.data?.map((guide) => <GuideCard key={guide.id} guide={guide} fullWidth />)}
      </ScrollView>
    </SafeAreaView>
  );
}
