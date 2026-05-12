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
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import {
  BookOpenIcon,
  QuestionMarkCircleIcon,
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";

import { createClient } from "@/lib/supabase/client";
import Logo from "@/components/heroui/logo";
import { ThemeSwitch } from "@/components/heroui/theme-switch";
import { SessionUser } from "@/types/job";

import { NotificationsProvider } from "../public/notifications/NotificationsProvider";

import { NavbarProfileDropdown } from "./NavbarDropdown";

interface HeaderProps {
  isAuthenticated: boolean | null;
}

export default function Header({ isAuthenticated }: HeaderProps) {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<SessionUser>(null);

  useEffect(() => {
    if (isAuthenticated !== true) {
      setUser(null);

      return;
    }

    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user;

      if (!sessionUser) {
        setUser(null);

        return;
      }

      setUser({
        id: sessionUser.id,
        name: sessionUser.user_metadata?.name?.split(" ")[0] || "Profile",
        avatar: sessionUser.user_metadata?.avatar_url || "",
      });
    });
  }, [isAuthenticated]);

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

        {isAuthenticated === null ? (
          <div className="hidden sm:flex items-center gap-3 ml-2">
            <div className="h-4 w-16 rounded bg-default-200 animate-pulse" />
            <div className="h-4 w-20 rounded bg-default-200 animate-pulse" />
            <div className="h-4 w-16 rounded bg-default-200 animate-pulse" />
          </div>
        ) : !isAuthenticated ? (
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

      {isAuthenticated === null ? (
        <>
          <NavbarContent
            className="hidden sm:flex basis-1/5 sm:basis-full"
            justify="end"
          >
            <NavbarItem className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-default-200 animate-pulse" />
              <div className="h-8 w-20 rounded-xl bg-default-200 animate-pulse" />
            </NavbarItem>
          </NavbarContent>
          <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
            <div className="h-8 w-8 rounded-md bg-default-200 animate-pulse" />
          </NavbarContent>
        </>
      ) : isAuthenticated ? (
        <>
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
              <ThemeSwitch
                fullWidth
                showLabel
                className="w-full justify-between px-2 text-foreground text-lg font-medium"
              />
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
