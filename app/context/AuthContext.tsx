"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

// 1. Create the container
const AuthContext = createContext<{ user: User | null; loading: boolean } | null>(null);

// 2. Create the Provider with all the logic
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if there's already a session on page load
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // Listen for any login/logout changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log("auth state changed", session?.user);
      setUser(session?.user ?? null);
    });

    // Cleanup the listener when component unmounts
    return () => listener.subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

// 3. Custom hook so components can easily access the context
export function useAuth() {
  return useContext(AuthContext);
}
