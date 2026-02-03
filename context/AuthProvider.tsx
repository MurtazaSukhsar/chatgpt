import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { Session } from "@supabase/supabase-js";

import { supabase } from "../lib/supabase";

export type UserRole = "admin" | "resident" | "unknown";

interface AuthContextValue {
  session: Session | null;
  role: UserRole;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ROLE_STORAGE_KEY = "user_role";

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<UserRole>("unknown");
  const [isLoading, setIsLoading] = useState(true);

  const hydrateRole = useCallback(async () => {
    const storedRole = await SecureStore.getItemAsync(ROLE_STORAGE_KEY);
    if (storedRole === "admin" || storedRole === "resident") {
      setRole(storedRole);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const loadSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (mounted) {
        setSession(data.session ?? null);
        await hydrateRole();
        setIsLoading(false);
      }
    };

    loadSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) {
        setRole("unknown");
        SecureStore.deleteItemAsync(ROLE_STORAGE_KEY);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [hydrateRole]);

  const signIn = useCallback(async (email: string, password: string) => {
    const { error, data } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) {
      throw error;
    }

    if (data.user?.user_metadata?.role === "admin" || data.user?.user_metadata?.role === "resident") {
      const nextRole = data.user.user_metadata.role as UserRole;
      setRole(nextRole);
      await SecureStore.setItemAsync(ROLE_STORAGE_KEY, nextRole);
    }
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const value = useMemo(
    () => ({
      session,
      role,
      isLoading,
      signIn,
      signOut
    }),
    [session, role, isLoading, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
