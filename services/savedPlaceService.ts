
import { supabase, unwrap } from "@/lib/supabase";
import { placeToColumns, type Place } from "@/lib/types";

export const listSaved = async () =>
  unwrap(await supabase.from("saved_places").select("*").order("created_at", { ascending: false }));

export const savePlace = async (place: Place) =>
  unwrap(await supabase.from("saved_places").insert(placeToColumns(place)));

export const unsavePlace = async (placeId: string) =>
  unwrap(await supabase.from("saved_places").delete().eq("place_id", placeId));
