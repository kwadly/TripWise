import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { daysBetween, parseISODate, toISODate } from "@/lib/dates";

type Props = { start: string; end: string; minDate: string; onChange: (start: string, end: string) => void };

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];

export default function RangeCalendar({ start, end, minDate, onChange }: Props) {
  const [month, setMonth] = useState(() => {
    const d = parseISODate(start || minDate);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const lead = month.getDay();
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: lead + count }, (_, i) =>
    i < lead ? null : toISODate(new Date(month.getFullYear(), month.getMonth(), i - lead + 1)),
  );
  const shift = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  const pick = (day: string) => {
    if (!start || end || daysBetween(start, day) < 0) onChange(day, "");
    else onChange(start, day);
  };

  return (
    <View className="rounded-3xl bg-white p-4">
      <View className="mb-3 flex-row items-center justify-between">
        <Pressable accessibilityLabel="Previous month" hitSlop={10} onPress={() => shift(-1)}>
          <Ionicons name="chevron-back" size={22} color="#2f3a28" />
        </Pressable>
        <Text className="text-base font-bold text-ink">
          {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </Text>
        <Pressable accessibilityLabel="Next month" hitSlop={10} onPress={() => shift(1)}>
          <Ionicons name="chevron-forward" size={22} color="#2f3a28" />
        </Pressable>
      </View>
      <View className="flex-row">
        {WEEK.map((d, i) => (
          <Text key={i} className="w-[14.28%] text-center text-xs font-bold text-ink/45">
            {d}
          </Text>
        ))}
      </View>
      <View className="mt-2 flex-row flex-wrap">
        {cells.map((day, i) => {
          if (!day) return <View key={i} className="h-11 w-[14.28%]" />;
          const past = daysBetween(minDate, day) < 0;
          const edge = day === start || day === end;
          const inside = !!start && !!end && daysBetween(start, day) > 0 && daysBetween(day, end) > 0;
          return (
            <Pressable
              key={i}
              disabled={past}
              onPress={() => pick(day)}
              accessibilityLabel={day}
              className={`h-11 w-[14.28%] items-center justify-center ${inside ? "bg-pin/35" : ""}`}
            >
              <View className={`h-9 w-9 items-center justify-center rounded-full ${edge ? "bg-ink" : ""}`}>
                <Text className={`text-sm font-semibold ${edge ? "text-white" : past ? "text-ink/25" : "text-ink"}`}>
                  {parseISODate(day).getDate()}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
