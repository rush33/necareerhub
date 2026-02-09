"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

import { ThemeSwitch } from "@/components/heroui/theme-switch";

export default function Topbar() {
  return (
    <header className="h-16 border-b border-divider bg-background flex items-center justify-between px-6 transition-colors">
      {/* Search */}
      <div className="flex items-center gap-2 text-default-400 hover:text-default-500 transition-colors">
        <MagnifyingGlassIcon className="h-5 w-5" />
        <input
          className="bg-transparent outline-none text-sm text-foreground placeholder:text-default-500 w-64"
          placeholder="Search..."
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <ThemeSwitch />

        {/* User Info */}
        <div className="text-sm text-right hidden sm:block">
          <p className="font-medium text-foreground leading-none">
            Alex Johnson
          </p>
          <span className="text-xs text-default-500">Admin</span>
        </div>

        {/* Optional: You can add an Avatar here if you like */}
        {/* <Avatar src="..." size="sm" /> */}
      </div>
    </header>
  );
}
