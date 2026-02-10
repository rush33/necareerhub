import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import clsx from "clsx";
import { redirect } from "next/navigation";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/heroui/theme-switch";
import Logo from "@/components/heroui/logo";
import { createServerSupabaseClient } from "@/lib/supabase/server";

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
                  "data-[active=true]:text-primary data-[active=true]:font-medium",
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
        <NavbarItem className="hidden sm:flex gap-2">
          <ThemeSwitch />
        </NavbarItem>

        <NavbarItem className="hidden md:flex">
          {isAuthenticated ? (
            <form action={logout}>
              <Button
                className="w-full text-left"
                color="danger"
                type="submit"
                variant="flat"
              >
                Log Out
              </Button>
            </form>
          ) : (
            <Button
              as={NextLink}
              className="text-sm font-medium"
              color="success"
              href="/login"
              variant="shadow"
            >
              Sign up 🔔
            </Button>
          )}
        </NavbarItem>
      </NavbarContent>

      {/* MOBILE - Top Bar Actions */}
      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        {/* If NOT authenticated, show Sign Up button here */}
        {!isAuthenticated && (
          <Button
            as={NextLink}
            className="text-sm font-medium"
            color="success"
            href="/login"
            size="sm"
            variant="shadow"
          >
            Sign up
          </Button>
        )}
        <NavbarMenuToggle />
      </NavbarContent>

      {/* MOBILE - Hamburger Menu Content */}
      <NavbarMenu>
        <div className="mx-4 mt-2 flex flex-col gap-2">
          {/* 1. Theme Switch */}
          <NavbarMenuItem>
            <div className="flex items-center justify-between w-full">
              <span className="text-lg text-default-500">Theme</span>
              <ThemeSwitch />
            </div>
          </NavbarMenuItem>

          {/* 2. Standard Nav Links */}
          {siteConfig.navMenuItems.map((item) => (
            <NavbarMenuItem key={item.href}>
              <Link
                as={NextLink}
                color={"foreground"}
                href={item.href}
                size="lg"
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          ))}

          {/* 3. Logout - Only visible when Authenticated */}
          {isAuthenticated && (
            <NavbarMenuItem>
              <form action={logout} className="w-full">
                <Button
                  className={clsx(
                    linkStyles({ color: "danger", size: "lg" }),
                    "w-full text-left",
                  )}
                  type="submit"
                >
                  Logout
                </Button>
              </form>
            </NavbarMenuItem>
          )}
        </div>
      </NavbarMenu>
    </HeroUINavbar>
  );
};
