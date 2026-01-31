"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import type { User } from "@supabase/supabase-js";

export function useAuthToken() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getToken = async () => {
      try {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();

        setToken(session?.access_token || null);
        setUser(session?.user || null);
      } catch (error) {
        console.error("Error getting token:", error);
      } finally {
        setLoading(false);
      }
    };

    getToken();
  }, []);

  return { token, user, loading };
}
