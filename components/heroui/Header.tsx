"use client";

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
import { useState } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  BookOpenIcon,
  QuestionMarkCircleIcon,
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";

import Logo from "@/components/heroui/logo";
import { ThemeSwitch } from "@/components/heroui/theme-switch";
import { useAuth } from "@/components/auth/AuthProvider";

import { NotificationsProvider } from "../public/notifications/NotificationsProvider";

import { NavbarProfileDropdown } from "./NavbarDropdown";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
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

        {(isAuthenticated === null || !isAuthenticated) && (
          <ul className="hidden lg:flex gap-4 justify-start ml-2">
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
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
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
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
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
                )}
                href="/donate"
                prefetch={false}
              >
                Donate
              </NextLink>
            </NavbarItem>
          </ul>
        )}

        {isAuthenticated === true && (
          <ul className="hidden lg:flex gap-4 justify-start ml-2">
            {user?.role === "admin" && (
              <NavbarItem>
                <NextLink
                  className={clsx(
                    "text-sm font-semibold text-violet-500 dark:text-violet-400 hover:opacity-80 transition-opacity",
                  )}
                  href="/admin"
                  prefetch={false}
                >
                  Admin Dashboard 🛠️
                </NextLink>
              </NavbarItem>
            )}
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
                )}
                data-active={pathname === "/profile"}
                href="/profile"
                prefetch={false}
              >
                Profile
              </NextLink>
            </NavbarItem>
            <NavbarItem>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
                )}
                data-active={pathname === "/saved"}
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
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
                )}
                data-active={pathname === "/resources"}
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
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
                )}
                data-active={pathname === "/feedback"}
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
                  "text-sm data-[active=true]:font-bold data-[active=true]:text-[#c986e6] dark:data-[active=true]:text-[#dca0f2]",
                )}
                data-active={pathname === "/donate"}
                href="/donate"
                prefetch={false}
              >
                Donate
              </NextLink>
            </NavbarItem>
          </ul>
        )}
      </NavbarContent>

      {isAuthenticated === true ? (
        <NavbarContent className="basis-1/5 sm:basis-full" justify="end">
          <NavbarItem className="flex items-center gap-2">
            {user ? (
              <>
                <NotificationsProvider userId={user.id} />
                <NavbarProfileDropdown
                  avatar={user.avatar}
                  userName={user.name}
                  onLogout={handleLogout}
                />
              </>
            ) : (
              <div className="h-8 w-8 rounded-full bg-default-200 animate-pulse" />
            )}
          </NavbarItem>
        </NavbarContent>
      ) : (
        <>
          <NavbarContent
            className="hidden lg:flex basis-1/5 lg:basis-full"
            justify="end"
          >
            <NavbarItem className="flex items-center gap-2">
              <ThemeSwitch />
              <Button
                as="a"
                className="font-medium shadow-[0_8px_24px_rgba(157,49,189,0.2)] dark:shadow-[0_8px_24px_rgba(231,156,255,0.18)]"
                color="primary"
                href="/login"
                size="sm"
                variant="shadow"
              >
                Get Reminder 🔔
              </Button>
            </NavbarItem>
          </NavbarContent>

          <NavbarContent className="lg:hidden basis-1 pl-4" justify="end">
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
              <ThemeSwitch
                fullWidth
                showLabel
                className="w-full justify-between px-2 text-foreground text-lg font-medium"
              />
            </NavbarMenuItem>

            <NavbarMenuItem>
              <Button
                as="a"
                className="w-full mt-4 font-medium"
                color="primary"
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
