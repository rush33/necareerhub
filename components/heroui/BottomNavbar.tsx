"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  BookmarkIcon,
  HomeIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";

import { useAuth } from "@/components/auth/AuthProvider";

const tabs = [
  { href: "/", label: "Home", Icon: HomeIcon },
  {
    href: "/resources",
    label: "Resources",
    Icon: GlobeAltIcon,
    aliases: ["/blog"],
  },
  { href: "/saved", label: "Saved", Icon: BookmarkIcon },
];

export default function BottomNavbar() {
  const pathname = usePathname() ?? "/";
  const { isAuthenticated } = useAuth();

  if (isAuthenticated !== true) return null;

  const isActive = (tab: (typeof tabs)[0]) => {
    const { href, aliases = [] } = tab;

    if (pathname === href) return true;

    if (href !== "/" && pathname.startsWith(`${href}/`)) return true;

    return aliases.some(
      (alias) => pathname === alias || pathname.startsWith(`${alias}/`),
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[60] md:hidden">
      <div
        className="flex justify-around items-center h-[72px] px-2 pb-1 bg-white 
    dark:bg-[#0f0d18] border-t  dark:border-white/[0.06]  border-gray-200"
      >
        {tabs.map((tab) => {
          const { href, label, Icon } = tab;
          const active = isActive(tab);

          return (
            <NextLink
              key={href}
              className={clsx(
                "relative flex flex-col items-center justify-center gap-1",
                "px-5 py-2 rounded-2xl transition-colors duration-200",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-default-400 hover:text-default-300",
              )}
              href={href}
              prefetch={false}
            >
              <Icon className="h-5 w-5 stroke-[1.7]" />
              <span className="text-[10px] font-medium tracking-wide">
                {label}
              </span>
              {active && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />
              )}
            </NextLink>
          );
        })}
      </div>
    </nav>
  );
}
