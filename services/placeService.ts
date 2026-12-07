import type { Place, Point, RouteLeg } from "@/lib/types";

const KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_KEY ?? "";
const PLACES = "https://places.googleapis.com/v1";
const ROUTES = "https://routes.googleapis.com/directions/v2:computeRoutes";
const FIELDS = ["id", "displayName", "formattedAddress", "location", "rating", "primaryTypeDisplayName", "photos", "types"]
  .map((f) => `places.${f}`)
  .join(",");

type GooglePlace = {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  location: Point;
  rating?: number;
  primaryTypeDisplayName?: { text: string };
  photos?: { name: string }[];
  types?: string[];
};

async function google<T>(url: string, body: unknown, fieldMask: string): Promise<T> {
  if (!KEY) throw new Error("Google Maps key is not configured");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": fieldMask },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message ?? "Google request failed");
  return data;
}

const toPlace = (p: GooglePlace): Place => ({
  id: p.id,
  name: p.displayName?.text ?? "Unnamed place",
  address: p.formattedAddress ?? null,
  category: p.primaryTypeDisplayName?.text ?? null,
  latitude: p.location.latitude,
  longitude: p.location.longitude,
  rating: p.rating ?? null,
  photoUrl: p.photos?.[0] ? `${PLACES}/${p.photos[0].name}/media?maxWidthPx=480&key=${KEY}` : null,
});

export async function searchPlaces(query: string, near?: Point | null, type?: string) {
  const data = await google<{ places?: GooglePlace[] }>(
    `${PLACES}/places:searchText`,
    {
      textQuery: query.trim(),
      pageSize: 12,
      ...(type && { includedType: type }),
      ...(near && { locationBias: { circle: { center: near, radius: 20000 } } }),
    },
    FIELDS,
  );
  return (data.places ?? []).map(toPlace);
}

const AREAS = ["locality", "country", "administrative_area_level_1", "administrative_area_level_2", "colloquial_area"];

export async function searchDestinations(query: string) {
  const data = await google<{ places?: GooglePlace[] }>(`${PLACES}/places:searchText`, { textQuery: query.trim(), pageSize: 10 }, FIELDS);
  return (data.places ?? [])
    .filter((p) => p.types?.some((t) => AREAS.includes(t)))
    .map((p) => ({ ...toPlace(p), city: !!p.types?.includes("locality") }));
}

export async function nearbyPlaces(near: Point) {
  const data = await google<{ places?: GooglePlace[] }>(
    `${PLACES}/places:searchNearby`,
    {
      includedTypes: ["tourist_attraction", "museum", "park", "restaurant", "cafe"],
      maxResultCount: 10,
      rankPreference: "POPULARITY",
      locationRestriction: { circle: { center: near, radius: 5000 } },
    },
    FIELDS,
  );
  return (data.places ?? []).map(toPlace);
}

const waypoint = ({ latitude, longitude }: Point) => ({ location: { latLng: { latitude, longitude } } });

export async function routeLegs(points: Point[]): Promise<RouteLeg[]> {
  const data = await google<{ routes?: { legs?: { duration?: string; distanceMeters?: number }[] }[] }>(
    ROUTES,
    {
      origin: waypoint(points[0]),
      destination: waypoint(points[points.length - 1]),
      intermediates: points.slice(1, -1).map(waypoint),
      travelMode: "DRIVE",
    },
    "routes.legs.duration,routes.legs.distanceMeters",
  );
  return (data.routes?.[0]?.legs ?? []).map((l) => ({ seconds: parseInt(l.duration ?? "0", 10), meters: l.distanceMeters ?? 0 }));
}

export const directionsUrl = (points: Point[]) => {
  const fmt = (p: Point) => `${p.latitude},${p.longitude}`;
  const destination = points[points.length - 1];
  const waypoints = points.slice(0, -1).map(fmt).join("|");
  return `https://www.google.com/maps/dir/?api=1&destination=${fmt(destination)}${waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : ""}`;
};
