import { NavbarContent, NavbarItem } from "@heroui/navbar";

import { ThemeSwitch } from "../heroui/theme-switch";

export function ProfileDropdownSkeleton() {
  return (
    <>
      {/* Desktop */}
      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="flex items-center gap-1">
          <ThemeSwitch />
          <div className="ml-2 w-16 h-7 rounded-md bg-default-100 animate-pulse" />
        </NavbarItem>
      </NavbarContent>

      {/* Mobile */}
      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <div className="w-16 h-7 rounded-full bg-default-100 animate-pulse" />
      </NavbarContent>
    </>
  );
}
