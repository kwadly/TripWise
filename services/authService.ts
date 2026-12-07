import { supabase } from "@/lib/supabase";

const check = ({ error }: { error: { message: string } | null }) => {
  if (error) throw new Error(error.message);
};

export const signIn = async (email: string, password: string) =>
  check(await supabase.auth.signInWithPassword({ email: email.trim(), password }));

export async function signUp(email: string, password: string, fullName: string) {
  const name = fullName.trim();
  const username = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 16) || "traveler"}${Math.floor(Math.random() * 900 + 100)}`;
  const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
  if (error) throw new Error(error.message);
  if (!data.session || !data.user) return { needsConfirmation: true };
  check(await supabase.from("profiles").insert({ id: data.user.id, full_name: name, username }));
  return { needsConfirmation: false };
}

export const signOut = async () => check(await supabase.auth.signOut());
