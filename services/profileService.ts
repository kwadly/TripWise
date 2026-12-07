import { currentUserId, supabase, unwrap } from "@/lib/supabase";

export const getProfile = async (id: string) =>
    unwrap(await supabase.from("profiles").select("*").eq("id", id).single());

export async function uploadAvatar(base64: string, mimeType = "image/jpeg") {
    const userId = await currentUserId();
    const body = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const path = `${userId}/avatar-${Date.now()}.jpg`;

    const { error } = await supabase.storage
        .from("avatars")
        .upload(path, body, {
            contentType: mimeType,
            upsert: true
        });

    if (error) throw new Error(error.message);

    const url = supabase.storage
        .from("avatars")
        .getPublicUrl(path).data.publicUrl;

    unwrap(
        await supabase
            .from("profiles")
            .update({ avatar_url: url })
            .eq("id", userId)
    );

    return url;
}

export const searchProfiles = async (term: string) => {
    const q = term.trim().replace(/[%,()]/g, "");

    return unwrap(
        await supabase
            .from("profiles")
            .select("id, full_name, username, avatar_url")
            .or(`full_name.ilike.%${q}%,username.ilike.%${q}%`)
            .limit(5)
    );
};