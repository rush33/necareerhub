"use client";

import { Bars3Icon } from "@heroicons/react/24/outline";

import { ThemeSwitch } from "@/components/heroui/theme-switch";

interface TopbarProps {
  onMenuOpen: () => void;
}

export default function Topbar({ onMenuOpen }: TopbarProps) {
  return (
    <header className="h-14 md:h-16 border-b border-divider bg-background/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 transition-colors sticky top-0 z-30">
      {/* Left: hamburger (mobile) */}
      <div className="flex items-center gap-3">
        {/* Hamburger — hidden on desktop */}
        <button
          aria-label="Open navigation menu"
          className="lg:hidden p-1.5 rounded-medium text-default-500 hover:bg-default-100 hover:text-foreground transition-colors"
          onClick={onMenuOpen}
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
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
