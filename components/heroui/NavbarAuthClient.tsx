"use client";

import { NavbarContent, NavbarItem } from "@heroui/navbar";
import { Button } from "@heroui/button";
import NextLink from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { ThemeSwitch } from "@/components/heroui/theme-switch";
import { SessionUser } from "@/types/job";
import { createClient } from "@/lib/supabase/client";

import { NotificationsProvider } from "../public/notifications/NotificationsProvider";

import { NavbarProfileDropdown } from "./NavbarDropdown";

function NavbarSkeleton() {
  return (
    <>
      {/* Desktop */}
      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="flex items-center gap-1">
          <ThemeSwitch />
          <div className="ml-2 w-16 h-7 rounded-md bg-default-100 animate-pulse" />
        </NavbarItem>
      </NavbarContent>

      {/* Mobile */}
      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <div className="w-16 h-7 rounded-full bg-default-100 animate-pulse" />
      </NavbarContent>
    </>
  );
}

export default function NavbarAuthClient() {
  const [user, setUser] = useState<SessionUser>(null);
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    // getSession() is synchronous from cache — no network call
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session?.user) {
        setUser(null);

        return;
      }
      const u = data.session.user;

      setUser({
        id: u.id,
        name: u.user_metadata?.name?.split(" ")[0] || "Profile",
        avatar: u.user_metadata?.avatar_url || "",
      });
    });

    // Keep in sync if user logs in/out in another tab
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null);

        return;
      }
      const u = session.user;

      setUser({
        id: u.id,
        name: u.user_metadata?.name?.split(" ")[0] || "Profile",
        avatar: u.user_metadata?.avatar_url || "",
      });
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();

    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  // Still resolving — show skeleton to avoid layout shift
  if (user === undefined) return <NavbarSkeleton />;

  //Loggedin
  if (user) {
    return (
      <>
        {/* Desktop */}
        <NavbarContent
          className="hidden sm:flex basis-1/5 sm:basis-full"
          justify="end"
        >
          <NavbarItem className="flex items-center gap-1">
            <NotificationsProvider userId={user.id} />
            <ThemeSwitch />
            <Button
              className="ml-2"
              color="danger"
              size="sm"
              variant="flat"
              onPress={handleLogout}
            >
              Logout
            </Button>
          </NavbarItem>
        </NavbarContent>

        {/* Mobile */}
        <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
          <div className="flex items-center gap-2">
            <NotificationsProvider userId={user.id} />
            <NavbarProfileDropdown
              avatar={user.avatar}
              userName={user.name}
              onLogout={handleLogout}
            />
          </div>
        </NavbarContent>
      </>
    );
  }

  // Guest
  return (
    <>
      {/* Desktop */}
      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="flex items-center gap-1">
          <ThemeSwitch />
          <Button
            as={NextLink}
            className="ml-2 font-medium bg-violet-500 dark:text-white"
            href="/login"
            size="sm"
            variant="shadow"
          >
            Get Reminders 🔔
          </Button>
        </NavbarItem>
      </NavbarContent>

      {/* Mobile */}
      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <ThemeSwitch />
        <Button
          as={NextLink}
          className="font-bold text-white bg-violet-500"
          href="/login"
          size="sm"
          variant="shadow"
        >
          Get Reminders 🔔
        </Button>
      </NavbarContent>
    </>
  );
}
