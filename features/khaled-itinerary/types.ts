import type { ItineraryItem, RouteLeg } from "@/lib/types";

export type ItineraryDay = {
  date: string;
  chip: string;
  title: string;
  items: ItineraryItem[];
};

export type DayRoute = { legs: RouteLeg[] | undefined; loading: boolean; error: unknown };
