"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  BriefcaseIcon,
  BookmarkIcon,
  GlobeAltIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

import { useAuth } from "@/components/auth/AuthProvider";

const tabs = [
  { href: "/jobs-for-you", label: "Jobs", Icon: BriefcaseIcon },
  {
    href: "/resources",
    label: "Resources",
    Icon: GlobeAltIcon,
    aliases: ["/blog"],
  },
  { href: "/saved", label: "Saved", Icon: BookmarkIcon },
  { href: "/profile", label: "Profile", Icon: UserIcon },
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
    <nav className="fixed bottom-0 left-0 right-0 z-[60] lg:hidden">
      <div
        className="flex items-center h-[64px] px-2 pb-0.5 bg-white 
    dark:bg-[#0f0d18] border-t  dark:border-white/[0.06]  border-gray-200"
      >
        {tabs.map((tab) => {
          const { href, label, Icon } = tab;
          const active = isActive(tab);

          return (
            <div key={href} className="flex-1 min-w-0 px-1">
              <NextLink
                className={clsx(
                  "relative w-full h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl",
                  "transition-colors duration-200",
                  active
                    ? "bg-[#c986e6]/10 text-[#c986e6] dark:bg-[#dca0f2]/10 dark:text-[#dca0f2]"
                    : "text-default-400 hover:text-default-300",
                )}
                href={href}
                prefetch={false}
              >
                <Icon className="h-4.5 w-4.5 shrink-0 stroke-[1.8]" />
                <span className="text-[9px] font-medium tracking-wide leading-none">
                  {label}
                </span>
              </NextLink>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
