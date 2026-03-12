"use client";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { Button } from "@heroui/button";
import NextLink from "next/link";
import { useRef } from "react";
import Image from "next/image";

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
        <Button isIconOnly radius="full" size="sm" variant="light">
          <span className="inline-flex items-center">
            {isAvatarUrl ? (
              <Image
                alt={userName}
                className="rounded-full object-cover"
                height={26}
                src={avatar}
                width={26}
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-neutral-700 text-white flex items-center justify-center font-medium">
                {initials}
              </div>
            )}
          </span>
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

        <DropdownItem key="saved" as={NextLink} href="/saved">
          Saved Jobs
        </DropdownItem>

        <DropdownItem key="blog" as={NextLink} href="/blog">
          Blog
        </DropdownItem>

        <DropdownItem key="about" as={NextLink} href="/about">
          About
        </DropdownItem>

        <DropdownItem key="logout" color="danger" onPress={handleLogout}>
          Logout
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
