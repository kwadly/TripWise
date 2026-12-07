import { useState } from "react";
import { router } from "expo-router";
import { searchProfiles } from "@/services/profileService";
import { searchDestinations } from "@/services/placeService";
import { useFetch } from "@/hooks/useFetch";
import { useDebounced } from "@/hooks/usePlaces";

export type Destination = {
    name: string;
    subtitle?: string;
    latitude?: number;
    longitude?: number;
};

export const POPULAR_DESTINATIONS: Destination[] = [
    { name: "New York City", subtitle: "United States", latitude: 40.7128, longitude: -74.006 },
    { name: "London", subtitle: "United Kingdom", latitude: 51.5072, longitude: -0.1276 },
    { name: "Paris", subtitle: "France", latitude: 48.8566, longitude: 2.3522 },
    { name: "Tokyo", subtitle: "Japan", latitude: 35.6762, longitude: 139.6503 },
    { name: "Cairo", subtitle: "Egypt", latitude: 30.0444, longitude: 31.2357 },
    { name: "Rome", subtitle: "Italy", latitude: 41.9028, longitude: 12.4964 },
    { name: "Dubai", subtitle: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708 },
];

export function useSearch() {
    const [query, setQuery] = useState("");
    const [recent, setRecent] = useState<Destination[]>([]);
    const term = useDebounced(query.trim());

    const places = useFetch(
        () => searchDestinations(term),
        [term],
        { enabled: term.length >= 2 }
    );

    const people = useFetch(
        () => searchProfiles(term),
        [term],
        { enabled: term.length >= 2 }
    );

    const open = (d: Destination) => {
        setRecent((r) => [d, ...r.filter((x) => x.name !== d.name)].slice(0, 5));

        const near = d.latitude != null
            ? { lat: String(d.latitude), lng: String(d.longitude) }
            : {};

        router.push({
            pathname: "/explore",
            params: { name: d.name, ...near }
        });
    };

    return {
        query,
        setQuery,
        searching: query.trim().length >= 2,
        recent,
        open,
        places: {
            ...places,
            data: places.data?.map((p) => ({
                name: p.name,
                subtitle: p.address !== p.name
                    ? (p.address ?? undefined)
                    : undefined,
                ...(p.city && {
                    latitude: p.latitude,
                    longitude: p.longitude
                }),
            })),
        },
        people,
    };
}