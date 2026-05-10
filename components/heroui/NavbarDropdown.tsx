"use client";
/* eslint-disable @next/next/no-img-element */

import {
  Dropdown,
  DropdownSection,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { Button } from "@heroui/button";
import {
  ChevronDownIcon,
  ComputerDesktopIcon,
  MoonIcon,
  SunIcon,
  ChatBubbleLeftIcon,
  HeartIcon,
  ArrowRightStartOnRectangleIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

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
  const { resolvedTheme, theme, setTheme } = useTheme();

  const initials = userName
    ? userName.split(" ")[0].charAt(0).toUpperCase()
    : "P";
  const isAvatarUrl = Boolean(
    avatar && (avatar.startsWith("http") || avatar.startsWith("/")),
  );

  const selectedTheme = theme ?? "system";

  const checkIcon = <CheckIcon className="h-4 w-4" />;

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
        <DropdownSection showDivider title="Theme">
          <DropdownItem
            key="theme-light"
            endContent={selectedTheme === "light" ? checkIcon : null}
            startContent={<SunIcon className="h-4 w-4" />}
            onPress={() => setTheme("light")}
          >
            Light
          </DropdownItem>
          <DropdownItem
            key="theme-dark"
            endContent={selectedTheme === "dark" ? checkIcon : null}
            startContent={<MoonIcon className="h-4 w-4" />}
            onPress={() => setTheme("dark")}
          >
            Dark
          </DropdownItem>
          <DropdownItem
            key="theme-system"
            description={
              resolvedTheme
                ? `Following ${resolvedTheme} mode`
                : "Match your device"
            }
            endContent={selectedTheme === "system" ? checkIcon : null}
            startContent={<ComputerDesktopIcon className="h-4 w-4" />}
            onPress={() => setTheme("system")}
          >
            System
          </DropdownItem>
        </DropdownSection>

        <DropdownItem
          key="feedback"
          className="sm:hidden"
          startContent={<ChatBubbleLeftIcon className="h-4 w-4" />}
          onPress={() => router.push("/feedback")}
        >
          Feedback
        </DropdownItem>

        <DropdownItem
          key="donate"
          className="sm:hidden"
          startContent={<HeartIcon className="h-4 w-4" />}
          onPress={() => router.push("/donate")}
        >
          Donate
        </DropdownItem>

        <DropdownItem
          key="logout"
          color="danger"
          startContent={<ArrowRightStartOnRectangleIcon className="h-4 w-4" />}
          onPress={onLogout}
        >
          Logout
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
