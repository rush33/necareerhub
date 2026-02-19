"use client";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { Button } from "@heroui/button";
import NextLink from "next/link";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { useRef } from "react";

import { ThemeSwitch } from "@/components/heroui/theme-switch";

interface NavbarProfileDropdownProps {
  userName: string;
  onLogout: () => Promise<void>;
}

export function NavbarProfileDropdown({
  userName,
  onLogout,
}: NavbarProfileDropdownProps) {
  const switchRef = useRef<HTMLInputElement>(null);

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
          endContent={<ChevronDownIcon className="w-4 h-4" />}
          size="sm"
          variant="flat"
        >
          {userName}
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
