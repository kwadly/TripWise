import { currentUserId, supabase, unwrap } from "@/lib/supabase";
import type { Guide, GuideWithPlaces } from "@/lib/types";

const GUIDE = "*, author:profiles(id, full_name, username, avatar_url)";

export async function listGuides(authorId?: string): Promise<Guide[]> {
  const query = supabase
    .from("guides")
    .select(`${GUIDE}, guide_places(count)`)
    .order("created_at", { ascending: false });
  const rows = unwrap(await (authorId ? query.eq("author_id", authorId) : query)) as unknown as (Guide & {
    guide_places: { count: number }[];
  })[];
  return rows.map(({ guide_places, ...g }) => ({ ...g, placeCount: guide_places[0]?.count ?? 0 }));
}

export const getGuide = async (id: string): Promise<GuideWithPlaces> =>
  unwrap(
    await supabase
      .from("guides")
      .select(`${GUIDE}, places:guide_places(*)`)
      .eq("id", id)
      .order("position", { referencedTable: "guide_places" })
      .single(),
  ) as unknown as GuideWithPlaces;

async function uploadGuidePhoto(base64: string, mimeType = "image/jpeg") {
  const path = `${await currentUserId()}/guide-${Date.now()}.jpg`;
  const body = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const { error } = await supabase.storage.from("guide-photos").upload(path, body, { contentType: mimeType });
  if (error) throw new Error(error.message);
  return supabase.storage.from("guide-photos").getPublicUrl(path).data.publicUrl;
}

export async function publishGuide(
  tripId: string,
  title: string,
  description: string,
  photo: { base64: string; mimeType?: string },
) {
  const trip = unwrap(await supabase.from("trips").select("destination").eq("id", tripId).single());
  const items = unwrap(
    await supabase.from("itinerary_items").select("*").eq("trip_id", tripId).order("day").order("position"),
  );
  if (items.length === 0) throw new Error("Add at least one place before publishing");

  const coverUrl = await uploadGuidePhoto(photo.base64, photo.mimeType);
  const guide = unwrap(
    await supabase
      .from("guides")
      .insert({
        author_id: await currentUserId(),
        trip_id: tripId,
        title: title.trim(),
        description: description.trim(),
        destination: trip.destination,
        cover_url: coverUrl,
      })
      .select("id")
      .single(),
  );

  const places = items.map((item, i) => ({
    guide_id: guide.id,
    position: i + 1,
    place_id: item.place_id,
    name: item.name,
    description: item.address ?? "",
    category: item.category,
    latitude: item.latitude,
    longitude: item.longitude,
    photo_url: item.photo_url,
  }));
  unwrap(await supabase.from("guide_places").insert(places));
  return guide.id;
}

export const deleteGuide = async (id: string) =>
  unwrap(await supabase.from("guides").delete().eq("id", id));