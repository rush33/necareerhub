"use client";

import { MagnifyingGlassIcon, Bars3Icon } from "@heroicons/react/24/outline";

import { ThemeSwitch } from "@/components/heroui/theme-switch";

interface TopbarProps {
  onMenuOpen: () => void;
}

export default function Topbar({ onMenuOpen }: TopbarProps) {
  return (
    <header className="h-14 md:h-16 border-b border-divider bg-background/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 transition-colors sticky top-0 z-30">
      {/* Left: hamburger (mobile) + search */}
      <div className="flex items-center gap-3">
        {/* Hamburger — hidden on desktop */}
        <button
          aria-label="Open navigation menu"
          className="lg:hidden p-1.5 rounded-medium text-default-500 hover:bg-default-100 hover:text-foreground transition-colors"
          onClick={onMenuOpen}
        >
          <Bars3Icon className="h-6 w-6" />
        </button>

        {/* Search — hidden on mobile to save space */}
        <div className="hidden sm:flex items-center gap-2 text-default-400 hover:text-default-500 transition-colors">
          <MagnifyingGlassIcon className="h-5 w-5" />
          <input
            className="bg-transparent outline-none text-sm text-foreground placeholder:text-default-500 w-48 lg:w-64"
            placeholder="Search..."
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Search icon-only on mobile */}
        <button className="sm:hidden p-1.5 rounded-medium text-default-500 hover:bg-default-100 transition-colors">
          <MagnifyingGlassIcon className="h-5 w-5" />
        </button>

        <ThemeSwitch />

        {/* User info — hidden on small mobile */}
        <div className="text-sm text-right hidden sm:block">
          <p className="font-medium text-foreground leading-none">Admin</p>
          <span className="text-xs text-default-500">Dashboard</span>
        </div>
      </div>
    </header>
  );
}
