import { currentUserId, supabase, unwrap } from "@/lib/supabase";
import { searchPlaces } from "@/services/placeService";

export const listVisited = async (userId: string) =>
    unwrap(
        await supabase
            .from("visited_countries")
            .select("*")
            .eq("user_id", userId)
            .order("created_at")
    );

export async function addVisited(code: string, name: string) {
    const results = await searchPlaces(`${name} country`);
    const match = results.find((p) => p.address === name) 
        ?? results.find((p) => !p.category);

    if (!match) throw new Error(`Couldn't find ${name} on the map`);

    return unwrap(
        await supabase
            .from("visited_countries")
            .insert({
                code,
                name,
                latitude: match.latitude,
                longitude: match.longitude
            })
            .select()
            .single()
    );
}

export const removeVisited = async (code: string) =>
    unwrap(
        await supabase
            .from("visited_countries")
            .delete()
            .eq("user_id", await currentUserId())
            .eq("code", code)
    );