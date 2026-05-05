"use client";

import type { SessionUser } from "@/types/job";

import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  NavbarItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import {
  BookOpenIcon,
  QuestionMarkCircleIcon,
  SunIcon,
  MoonIcon,
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";

import { createClient } from "@/lib/supabase/client";
import Logo from "@/components/heroui/logo";
import { ThemeSwitch } from "@/components/heroui/theme-switch";

import { NotificationsProvider } from "../public/notifications/NotificationsProvider";

import { NavbarProfileDropdown } from "./NavbarDropdown";

interface HeaderProps {
  user: SessionUser;
}

export default function Header({ user }: HeaderProps) {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const handleLogout = async () => {
    const supabase = createClient();

    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <HeroUINavbar
      className="z-[9999]"
      isMenuOpen={isMenuOpen}
      maxWidth="xl"
      position="sticky"
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <Logo />
        </NavbarBrand>

        {!user ? (
          <ul className="hidden sm:flex gap-4 justify-start ml-2">
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href="/blog"
                prefetch={false}
              >
                Blog
              </NextLink>
            </NavbarItem>
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href="/feedback"
                prefetch={false}
              >
                Feedback
              </NextLink>
            </NavbarItem>
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href="/donate"
                prefetch={false}
              >
                Donate
              </NextLink>
            </NavbarItem>
          </ul>
        ) : (
          <ul className="hidden sm:flex gap-4 justify-start ml-2">
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href="/saved"
                prefetch={false}
              >
                Saved Jobs
              </NextLink>
            </NavbarItem>
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href="/resources"
                prefetch={false}
              >
                Resources
              </NextLink>
            </NavbarItem>
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href="/feedback"
                prefetch={false}
              >
                Feedback
              </NextLink>
            </NavbarItem>
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href="/donate"
                prefetch={false}
              >
                Donate
              </NextLink>
            </NavbarItem>
          </ul>
        )}
      </NavbarContent>

      {user ? (
        <>
          <NavbarContent className="basis-1/5 sm:basis-full" justify="end">
            <NavbarItem className="flex items-center gap-2">
              <NotificationsProvider userId={user.id} />
              <NavbarProfileDropdown
                avatar={user.avatar}
                userName={user.name}
                onLogout={handleLogout}
              />
            </NavbarItem>
          </NavbarContent>
        </>
      ) : (
        <>
          <NavbarContent
            className="hidden sm:flex basis-1/5 sm:basis-full"
            justify="end"
          >
            <NavbarItem className="flex items-center gap-2">
              <ThemeSwitch />
              <Button
                as={NextLink}
                className="text-white font-medium bg-violet-500"
                href="/login"
                prefetch={false}
                size="sm"
                variant="shadow"
              >
                Get Reminder 🔔
              </Button>
            </NavbarItem>
          </NavbarContent>

          <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
            <NavbarMenuToggle
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            />
          </NavbarContent>

          <NavbarMenu className="pt-6 pb-8 gap-0 bg-background/95 backdrop-blur-md">
            {/* Nav Items */}
            <NavbarMenuItem>
              <NextLink
                className="flex items-center gap-3 w-full py-3 px-2 rounded-xl text-foreground transition-all duration-200 text-lg font-medium"
                href="/"
                prefetch={false}
                onClick={() => setIsMenuOpen(false)}
              >
                <BriefcaseIcon className="w-6 h-6" />
                Jobs
              </NextLink>
            </NavbarMenuItem>

            <NavbarMenuItem>
              <NextLink
                className="flex items-center gap-3 w-full py-3 px-2 rounded-xl text-foreground transition-all duration-200 text-lg font-medium"
                href="/blog"
                prefetch={false}
                onClick={() => setIsMenuOpen(false)}
              >
                <BookOpenIcon className="w-6 h-6" />
                Blog
              </NextLink>
            </NavbarMenuItem>

            <NavbarMenuItem>
              <NextLink
                className="flex items-center gap-3 w-full py-3 px-2 rounded-xl text-foreground transition-all duration-200 text-lg font-medium"
                href="/about"
                prefetch={false}
                onClick={() => setIsMenuOpen(false)}
              >
                <QuestionMarkCircleIcon className="w-6 h-6" />
                About Us
              </NextLink>
            </NavbarMenuItem>

            <NavbarMenuItem>
              <NextLink
                className="flex items-center gap-3 w-full py-3 px-2 rounded-xl text-foreground transition-all duration-200 text-lg font-medium"
                href="/feedback"
                prefetch={false}
                onClick={() => setIsMenuOpen(false)}
              >
                <ChatBubbleLeftRightIcon className="w-6 h-6" />
                Feedback
              </NextLink>
            </NavbarMenuItem>

            <NavbarMenuItem>
              <NextLink
                className="flex items-center gap-3 w-full py-3 px-2 rounded-xl text-foreground transition-all duration-200 text-lg font-medium"
                href="/donate"
                prefetch={false}
                onClick={() => setIsMenuOpen(false)}
              >
                <HeartIcon className="w-6 h-6" />
                Donate
              </NextLink>
            </NavbarMenuItem>

            {/* Divider */}
            <NavbarMenuItem className="my-2">
              <div className="w-full h-px bg-divider" />
            </NavbarMenuItem>

            {/* Theme Switch Row */}
            <NavbarMenuItem>
              <button
                className="flex items-center gap-3 w-full py-3 px-2 rounded-xl text-foreground text-lg font-medium"
                onClick={() => {
                  theme === "light" ? setTheme("dark") : setTheme("light");
                }}
              >
                {theme === "light" ? (
                  <MoonIcon className="w-6 h-6" />
                ) : (
                  <SunIcon className="w-6 h-6" />
                )}
                Toggle theme
              </button>
            </NavbarMenuItem>

            <NavbarMenuItem>
              <Button
                as={NextLink}
                className="text-white w-full mt-4 font-medium bg-violet-500"
                href="/login"
                size="lg"
                variant="shadow"
              >
                Sign In
              </Button>
            </NavbarMenuItem>
          </NavbarMenu>
        </>
      )}
    </HeroUINavbar>
  );
}
