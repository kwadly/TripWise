import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import RangeCalendar from "@/components/ui/RangeCalendar";
import { daysBetween, formatShort, toISODate } from "@/lib/dates";
import { hasErrors, validateTrip, type Errors } from "@/lib/validation";
import StepHeader from "@/features/lamees-new-trip/components/StepHeader";
import { useNewTripParams } from "@/features/lamees-new-trip/hooks/useNewTrip";

export default function DatesScreen() {
  const params = useNewTripParams();
  const today = toISODate(new Date());
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [errors, setErrors] = useState<Errors<"destination" | "startDate" | "endDate">>({});
  const nights = start && end ? daysBetween(start, end) : null;

  const next = () => {
    const found = validateTrip({ destination: params.destination ?? "", startDate: start, endDate: end }, today);
    setErrors(found);
    if (hasErrors(found)) return;
    router.push({ pathname: "/new-trip/landmarks", params: { ...params, location: undefined, start, end } });
  };

  return (
    <View className="flex-1 bg-[#f5f3ee]">
      <StepHeader step={2} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}>
        <View className="mb-2 self-start flex-row items-center rounded-full bg-[#e7ecd4] px-3 py-1.5">
          <Text className="text-[11px] font-semibold text-[#2f3a28]">📍 {params.destination}</Text>
        </View>
        <Text className="text-[25px] font-bold text-[#2f3a28]">When are you going?</Text>
        <Text className="mb-4 mt-1 text-[13px] text-[#2f3a28]/65">Tap your first day, then your last.</Text>
        <RangeCalendar
          start={start}
          end={end}
          minDate={today}
          onChange={(s, e) => {
            setStart(s);
            setEnd(e);
            setErrors({});
          }}
        />
        <View className="mt-4 flex-row gap-3">
          {(["startDate", "endDate"] as const).map((field) => {
            const value = field === "startDate" ? start : end;
            return (
              <View key={field} className={`flex-1 rounded-[17px] border bg-white px-4 py-3 ${errors[field] ? "border-red-400" : "border-[#2f3a28]/[0.06]"}`}>
                <Text className="text-[10px] font-bold uppercase tracking-[1px] text-[#2f3a28]/55">{field === "startDate" ? "Start" : "End"}</Text>
                <Text className="mt-1 text-[15px] font-semibold text-[#2f3a28]">{value ? formatShort(value) : "—"}</Text>
              </View>
            );
          })}
        </View>
        {[errors.destination, errors.startDate, errors.endDate].filter(Boolean).map((e) => (
          <Text key={e} className="mt-2 text-sm text-red-600">
            {e}
          </Text>
        ))}
      </ScrollView>
      <View className="border-t border-[#2f3a28]/[0.06] bg-[#f5f3ee] px-5 pb-6 pt-4">
        <Pressable
          accessibilityRole="button"
          onPress={next}
          className={`h-[54px] flex-row items-center justify-center rounded-full ${start && end ? "bg-[#c1cb9c]" : "bg-[#c1cb9c]/55"}`}
        >
          <Text className="text-[14px] font-bold text-[#2f3a28]">
            {nights === null ? "Pick your dates" : `Continue · ${nights + 1} day${nights === 0 ? "" : "s"}`}
          </Text>
          <Text className="ml-2 text-[16px] font-bold text-[#2f3a28]">→</Text>
        </Pressable>
      </View>
    </View>
  );
}
