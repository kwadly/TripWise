import type { Session } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import { useFetch } from "@/hooks/useFetch";
import { getProfile } from "@/services/profileService";

type AuthState = { session: Session | null; ready: boolean };

const AuthContext = createContext<AuthState>({ session: null, ready: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ session: null, ready: false });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setState({ session: data.session, ready: true }));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setState({ session, ready: true }));
    return () => data.subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

export function useUserId() {
  const id = useAuth().session?.user.id;
  if (!id) throw new Error("Not authenticated");
  return id;
}

export function useProfile(id?: string) {
  const own = useAuth().session?.user.id;
  const profileId = id ?? own;
  return useFetch(() => getProfile(profileId!), [profileId], { enabled: !!profileId, refreshOn: ["profile"] });
}
