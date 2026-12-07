import { supabase, unwrap } from "@/lib/supabase";
import { placeToColumns, type Place } from "@/lib/types";

export const listItems = async (tripId: string) =>
  unwrap(
    await supabase
      .from("itinerary_items")
      .select("*")
      .eq("trip_id", tripId)
      .order("day")
      .order("position")
      .order("created_at"),
  );

export async function addItem(tripId: string, day: string, place: Place) {
  const { count } = await supabase
    .from("itinerary_items")
    .select("id", { count: "exact", head: true })
    .eq("trip_id", tripId)
    .eq("day", day);
  return unwrap(
    await supabase
      .from("itinerary_items")
      .insert({ ...placeToColumns(place), trip_id: tripId, day, position: count ?? 0 })
      .select()
      .single(),
  );
}

export async function removeItem(id: string) {
  const [removed] = unwrap(await supabase.from("itinerary_items").delete().eq("id", id).select("trip_id, day"));
  if (!removed) return;
  const rest = unwrap(
    await supabase.from("itinerary_items").select("id, position").eq("trip_id", removed.trip_id).eq("day", removed.day).order("position").order("created_at"),
  );
  await Promise.all(
    rest.map((item, i) => (item.position === i ? null : supabase.from("itinerary_items").update({ position: i }).eq("id", item.id))),
  );
}
