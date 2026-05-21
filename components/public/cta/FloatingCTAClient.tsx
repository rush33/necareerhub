"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/auth/AuthProvider";

import FloatingCTA from "./FloatingCTA";

export default function FloatingCTAClient() {
  const [isGuest, setIsGuest] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated === null) return;
    setIsGuest(!isAuthenticated);
  }, [isAuthenticated]);

  if (!isGuest) return null;

  return <FloatingCTA />;
}
