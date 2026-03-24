"use client";

import { useEffect, useState } from "react";

import { createClient } from "@/lib/supabase/client";

import FloatingCTA from "./FloatingCTA";

export default function FloatingCTAClient() {
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      setIsGuest(!data.session);
    });
  }, []);

  if (!isGuest) return null;

  return <FloatingCTA />;
}
