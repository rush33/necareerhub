import { NavbarContent, NavbarItem } from "@heroui/navbar";

import { ThemeSwitch } from "../heroui/theme-switch";

export function ProfileDropdownSkeleton() {
  return (
    <>
      {/* Desktop */}
      <NavbarContent
        className="hidden lg:flex basis-1/5 lg:basis-full"
        justify="end"
      >
        <NavbarItem className="flex items-center gap-1">
          <ThemeSwitch />
          <div className="ml-2 w-16 h-7 rounded-md bg-default-100 animate-pulse" />
        </NavbarItem>
      </NavbarContent>

      {/* Mobile */}
      <NavbarContent className="lg:hidden basis-1 pl-4" justify="end">
        <div className="w-16 h-7 rounded-full bg-default-100 animate-pulse" />
      </NavbarContent>
    </>
  );
}
