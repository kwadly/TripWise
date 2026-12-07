import { supabase, unwrap } from "@/lib/supabase";
import { placeToColumns, type Place, type Point, type TripWithCount } from "@/lib/types";

export async function listTrips(): Promise<TripWithCount[]> {
  const rows = unwrap(
    await supabase
      .from("trips")
      .select("*, itinerary_items(count)")
      .order("start_date", { ascending: true }),
  );

  return rows.map(({ itinerary_items, ...trip }) => ({
    ...trip,
    placeCount: (itinerary_items as unknown as { count: number }[])[0]?.count ?? 0,
  }));
}

export const getTrip = async (id: string) =>
  unwrap(await supabase.from("trips").select("*").eq("id", id).single());

export async function createTrip(input: {
  destination: string;
  startDate: string;
  endDate: string;
  location: Point | null;
  highlights: Place[];
  days: string[];
}) {
  const trip = unwrap(
    await supabase
      .from("trips")
      .insert({
        destination: input.destination.trim(),
        start_date: input.startDate,
        end_date: input.endDate,
        latitude: input.location?.latitude ?? null,
        longitude: input.location?.longitude ?? null,
      })
      .select()
      .single(),
  );

  if (input.highlights.length) {
    const items = input.highlights.map((place, i) => ({
      ...placeToColumns(place),
      trip_id: trip.id,
      day: input.days[i % input.days.length],
      position: Math.floor(i / input.days.length),
    }));

    unwrap(await supabase.from("itinerary_items").insert(items));
  }

  return trip;
}

export const deleteTrip = async (id: string) =>
  unwrap(await supabase.from("trips").delete().eq("id", id));