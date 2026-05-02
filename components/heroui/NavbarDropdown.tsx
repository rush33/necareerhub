"use client";
/* eslint-disable @next/next/no-img-element */

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { Button } from "@heroui/button";
import { useRef } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

import { ThemeSwitch } from "@/components/heroui/theme-switch";

interface NavbarProfileDropdownProps {
  userName: string;
  avatar: string;
  onLogout: () => Promise<void>;
}

export function NavbarProfileDropdown({
  userName,
  avatar,
  onLogout,
}: NavbarProfileDropdownProps) {
  const router = useRouter();
  const switchRef = useRef<HTMLInputElement>(null);

  const initials = userName
    ? userName.split(" ")[0].charAt(0).toUpperCase()
    : "P";
  const isAvatarUrl = Boolean(
    avatar && (avatar.startsWith("http") || avatar.startsWith("/")),
  );
  const handleLogout = () => {
    onLogout();
  };

  const handleThemeRowClick = () => {
    switchRef.current?.click();
  };

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Button
          className="flex items-center gap-1 px-1.5"
          endContent={<ChevronDownIcon className="h-4 w-4 shrink-0" />}
          radius="full"
          size="sm"
          variant="light"
        >
          {isAvatarUrl ? (
            <img
              alt={userName}
              className="h-[26px] w-[26px] rounded-full object-cover shrink-0"
              decoding="async"
              height={26}
              loading="lazy"
              src={`${avatar}?width=52&quality=30&format=webp`}
              width={26}
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-neutral-700 text-white flex items-center justify-center font-medium shrink-0">
              {initials}
            </div>
          )}
        </Button>
      </DropdownTrigger>

      <DropdownMenu aria-label="Profile Actions">
        <DropdownItem
          key="theme"
          className="h-12"
          textValue="Toggle theme"
          onPress={handleThemeRowClick}
        >
          <div className="flex items-center justify-between w-full h-full gap-2">
            <span>Toggle theme</span>
            <div className="pointer-events-none">
              <ThemeSwitch ref={switchRef} />
            </div>
          </div>
        </DropdownItem>

        <DropdownItem
          key="feedback"
          className="sm:hidden"
          onPress={() => router.push("/feedback")}
        >
          Feedback
        </DropdownItem>

        <DropdownItem
          key="donate"
          className="sm:hidden"
          onPress={() => router.push("/donate")}
        >
          Donate
        </DropdownItem>

        <DropdownItem key="logout" color="danger" onPress={handleLogout}>
          Logout
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
