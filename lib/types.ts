import type { Row } from "@/lib/database.types";

export type Point = { latitude: number; longitude: number };

export type Place = Point & {
  id: string;
  name: string;
  address: string | null;
  category: string | null;
  rating: number | null;
  photoUrl: string | null;
};

export type RouteLeg = { seconds: number; meters: number };

export type Profile = Row<"profiles">;
export type Trip = Row<"trips">;
export type ItineraryItem = Row<"itinerary_items">;
export type SavedPlace = Row<"saved_places">;
export type Expense = Row<"expenses">;
export type VisitedCountry = Row<"visited_countries">;
export type GuidePlace = Row<"guide_places">;
export type Author = Pick<Profile, "id" | "full_name" | "username" | "avatar_url">;
export type Guide = Row<"guides"> & { author: Author | null; placeCount?: number };
export type GuideWithPlaces = Guide & { places: GuidePlace[] };
export type TripWithCount = Trip & { placeCount: number };

type PlaceColumns = Pick<ItineraryItem, "place_id" | "name" | "address" | "category" | "latitude" | "longitude" | "photo_url" | "rating">;

export const placeToColumns = (p: Place): PlaceColumns => ({
  place_id: p.id,
  name: p.name,
  address: p.address,
  category: p.category,
  latitude: p.latitude,
  longitude: p.longitude,
  photo_url: p.photoUrl,
  rating: p.rating,
});

export const columnsToPlace = (r: PlaceColumns): Place => ({
  id: r.place_id,
  name: r.name,
  address: r.address,
  category: r.category,
  latitude: r.latitude,
  longitude: r.longitude,
  photoUrl: r.photo_url,
  rating: r.rating,
});

export const authorName = (a: Author | null) => a?.full_name || "TripWise team";
export const authorHandle = (a: Author | null) => (a?.username ? `@${a.username}` : "@tripwise");
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || "TW";
