"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { createClient } from "@/lib/supabase/client";
import { AuthState, SessionUser } from "@/types/job";

type JobRecsProfileStatus = "needs_upgrade" | "complete" | null;

type AuthContextValue = {
  isAuthenticated: AuthState;
  user: SessionUser;
  onboardingComplete: boolean;
  jobRecsProfileStatus: JobRecsProfileStatus;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function hasNechAuthCookie() {
  return document.cookie.split(";").some((cookiePart) => {
    const [name, ...rest] = cookiePart.trim().split("=");

    if (name !== "nech-auth") return false;

    return rest.join("=").trim() !== "";
  });
}

function hasSupabaseAuthCookie() {
  return document.cookie.split(";").some((cookiePart) => {
    const [name] = cookiePart.trim().split("=");

    return name.startsWith("sb-") && name.includes("-auth-token");
  });
}

function writeNechAuthCookie() {
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";

  document.cookie = `nech-auth=1; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax${secure}`;
}

function clearNechAuthCookie() {
  document.cookie = "nech-auth=; path=/; max-age=0; SameSite=Lax";
}

function mapSessionUser(
  session: Awaited<
    ReturnType<ReturnType<typeof createClient>["auth"]["getSession"]>
  >["data"]["session"],
): SessionUser {
  const sessionUser = session?.user;

  if (!sessionUser) return null;

  return {
    id: sessionUser.id,
    name: sessionUser.user_metadata?.name?.split(" ")[0] || "Profile",
    avatar: sessionUser.user_metadata?.avatar_url || "",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<AuthState>(null);
  const [user, setUser] = useState<SessionUser>(null);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const supabase = useMemo(() => createClient(), []);
  const [jobRecsProfileStatus, setJobRecsProfileStatus] =
    useState<JobRecsProfileStatus>(null);

  useEffect(() => {
    let mounted = true;

    const applySession = async (
      session: Awaited<
        ReturnType<ReturnType<typeof createClient>["auth"]["getSession"]>
      >["data"]["session"],
    ) => {
      const authenticated = !!session;

      if (!mounted) return;

      setIsAuthenticated(authenticated);

      setOnboardingComplete(
        session?.user?.app_metadata?.onboarding_complete === true,
      );

      setJobRecsProfileStatus(
        (session?.user?.app_metadata
          ?.job_recs_profile_status as JobRecsProfileStatus) ?? null,
      );

      if (session?.user) {
        try {
          const { data: profile } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", session.user.id)
            .single();

          setUser({
            id: session.user.id,
            name:
              session.user.user_metadata?.full_name?.split(" ")[0] || "User",
            avatar: session.user.user_metadata?.avatar_url || "",
            role: profile?.role || "user",
          });
        } catch {
          setUser(mapSessionUser(session));
        }
      } else {
        setUser(null);
      }

      document.documentElement.setAttribute(
        "data-auth",
        authenticated ? "authenticated" : "guest",
      );

      if (authenticated) {
        writeNechAuthCookie();
      } else {
        clearNechAuthCookie();
      }
    };

    if (hasNechAuthCookie() && hasSupabaseAuthCookie()) {
      setIsAuthenticated(true);
      document.documentElement.setAttribute("data-auth", "authenticated");
      supabase.auth.getSession().then(({ data }) => applySession(data.session));
    } else {
      supabase.auth.getSession().then(({ data }) => applySession(data.session));
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      applySession(session);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      user,
      onboardingComplete,
      jobRecsProfileStatus,
      logout: async () => {
        await supabase.auth.signOut();
        clearNechAuthCookie();
        document.documentElement.setAttribute("data-auth", "guest");
        setIsAuthenticated(false);
        setUser(null);
        setOnboardingComplete(false);
        setJobRecsProfileStatus(null);
      },
    }),
    [isAuthenticated, user, onboardingComplete, jobRecsProfileStatus, supabase],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
