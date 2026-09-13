"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@heroui/button";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import clsx from "clsx";
import {
  ChevronDownIcon,
  ComputerDesktopIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";

type ThemeMode = "light" | "dark" | "system";

const THEME_LABELS: Record<ThemeMode, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

interface ThemeSwitchProps {
  className?: string;
  fullWidth?: boolean;
  showLabel?: boolean;
}

function getThemeIcon(theme: ThemeMode, resolvedTheme: string | undefined) {
  if (theme === "system") {
    return <ComputerDesktopIcon className="h-5 w-5" />;
  }

  if ((resolvedTheme ?? theme) === "dark") {
    return <MoonIcon className="h-5 w-5" />;
  }

  return <SunIcon className="h-5 w-5" />;
}

export function ThemeSwitch({
  className,
  fullWidth = false,
  showLabel = false,
}: ThemeSwitchProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedTheme = useMemo<ThemeMode>(() => {
    if (!mounted) {
      return "system";
    }

    if (theme === "light" || theme === "dark" || theme === "system") {
      return theme;
    }

    return "system";
  }, [mounted, theme]);

  const selectedKeys = useMemo(
    () => new Set<ThemeMode>([selectedTheme]),
    [selectedTheme],
  );

  const buttonLabel = useMemo(() => {
    if (selectedTheme !== "system") {
      return THEME_LABELS[selectedTheme];
    }

    if (!mounted || !resolvedTheme) {
      return "System";
    }

    return `System (${THEME_LABELS[resolvedTheme as "light" | "dark"]})`;
  }, [mounted, resolvedTheme, selectedTheme]);

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Button
          aria-label="Theme select button"
          className={clsx(
            "text-default-600",
            fullWidth && "w-full justify-between",
            className,
          )}
          endContent={
            showLabel ? <ChevronDownIcon className="h-4 w-4 shrink-0" /> : null
          }
          isIconOnly={!showLabel}
          radius="full"
          size="sm"
          variant="light"
        >
          {showLabel ? (
            <div className="flex items-center gap-2">
              {getThemeIcon(selectedTheme, resolvedTheme)}
              <span>{buttonLabel}</span>
            </div>
          ) : (
            getThemeIcon(selectedTheme, resolvedTheme)
          )}
        </Button>
      </DropdownTrigger>

      <DropdownMenu
        disallowEmptySelection
        aria-label="Theme"
        selectedKeys={selectedKeys}
        selectionMode="single"
        onAction={(key) => setTheme(String(key))}
      >
        <DropdownItem
          key="light"
          classNames={{ title: "text-base md:text-lg" }}
          startContent={<SunIcon className="h-4 w-4" />}
        >
          Light
        </DropdownItem>
        <DropdownItem
          key="dark"
          classNames={{ title: "text-base md:text-lg" }}
          startContent={<MoonIcon className="h-4 w-4" />}
        >
          Dark
        </DropdownItem>
        <DropdownItem
          key="system"
          classNames={{ title: "text-base md:text-lg" }}
          description={
            mounted && resolvedTheme
              ? `Following ${resolvedTheme} mode`
              : "Match your device preference"
          }
          startContent={<ComputerDesktopIcon className="h-4 w-4" />}
        >
          System
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
