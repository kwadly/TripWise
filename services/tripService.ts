import { supabase, unwrap } from "@/lib/supabase";
import type { TripWithCount } from "@/lib/types";

export async function listTrips(): Promise<TripWithCount[]> {
  const rows = unwrap(
    await supabase.from("trips").select("*, itinerary_items(count)").order("start_date", { ascending: true }),
  );
  return rows.map(({ itinerary_items, ...trip }) => ({
    ...trip,
    placeCount: (itinerary_items as unknown as { count: number }[])[0]?.count ?? 0,
  }));
}

export const getTrip = async (id: string) =>
  unwrap(await supabase.from("trips").select("*").eq("id", id).single());

export const deleteTrip = async (id: string) => unwrap(await supabase.from("trips").delete().eq("id", id));
