import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import clsx from "clsx";
import { redirect } from "next/navigation";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/heroui/theme-switch";
import Logo from "@/components/heroui/logo";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NotificationsProvider } from "@/components/public/notifications/NotificationsProvider";

import { NavbarProfileDropdown } from "./NavbarDropdown";

export async function logout() {
  "use server";
  const supabase = await createServerSupabaseClient();

  await supabase.auth.signOut();
  redirect("/");
}

export const Navbar = async () => {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userName = user?.user_metadata?.name?.split(" ")[0] || "Profile";
  const userAvatar = user?.user_metadata?.avatar_url || "Profile";
  const userId = user?.id || "";
  const isAuthenticated = Boolean(user);

  return (
    <HeroUINavbar maxWidth="xl" position="sticky">
      {/* LEFT - Brand & Desktop Nav */}
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <Logo />
        </NavbarBrand>

        <ul className="hidden lg:flex gap-4 justify-start ml-2">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "data-[active=true]:text-primary data-[active=true]:font-medium text-sm",
                )}
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      {/* RIGHT - Desktop Actions */}
      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="flex items-center gap-1">
          {isAuthenticated ? (
            <>
              <NotificationsProvider userId={userId} />
              <ThemeSwitch />
              <form action={logout}>
                <Button
                  className="ml-2"
                  color="danger"
                  size="sm"
                  type="submit"
                  variant="flat"
                >
                  Logout
                </Button>
              </form>
            </>
          ) : (
            <>
              <ThemeSwitch />
              <Button
                as={NextLink}
                className="ml-2 font-medium bg-violet-500 dark:text-white"
                href="/login"
                size="sm"
                variant="shadow"
              >
                Sign in
              </Button>
            </>
          )}
        </NavbarItem>
      </NavbarContent>

      {/* MOBILE - Top Bar Actions */}
      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <NotificationsProvider userId={userId} />
            <NavbarProfileDropdown
              avatar={userAvatar}
              userName={userName}
              onLogout={logout}
            />
          </div>
        ) : (
          <>
            <ThemeSwitch />
            <Button
              as={NextLink}
              className="font-bold text-white bg-violet-500"
              href="/login"
              size="sm"
              variant="shadow"
            >
              Sign in
            </Button>
          </>
        )}
      </NavbarContent>
    </HeroUINavbar>
  );
};
