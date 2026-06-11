"use client";

import {
  BriefcaseIcon,
  PlusIcon,
  BuildingOffice2Icon,
  Cog6ToothIcon,
  ArrowLeftEndOnRectangleIcon,
  DocumentTextIcon,
  PencilSquareIcon,
  XMarkIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useEffect } from "react";

import Logo from "../heroui/logo";

// ─── Nav data ─────────────────────────────────────────────────────────────────

const NAV_SECTIONS = [
  {
    label: "Job Listings",
    items: [
      { href: "/admin/jobs", label: "All Jobs", Icon: BriefcaseIcon },
      { href: "/admin/jobs/new", label: "Add New Job", Icon: PlusIcon },
    ],
  },
  {
    label: "Departments",
    items: [
      {
        href: "/admin/departments",
        label: "All Departments",
        Icon: BuildingOffice2Icon,
      },
      {
        href: "/admin/departments/new",
        label: "Add New Department",
        Icon: PlusIcon,
      },
    ],
  },
  {
    label: "Blog",
    items: [
      { href: "/admin/blogs", label: "Manage Blogs", Icon: DocumentTextIcon },
      {
        href: "/admin/blogs/new",
        label: "Write a Blog",
        Icon: PencilSquareIcon,
      },
    ],
  },
  {
    label: "Community",
    items: [
      {
        href: "/admin/feedback",
        label: "User Feedback",
        Icon: ChatBubbleLeftRightIcon,
      },
    ],
  },
];

// ─── Inner content (shared between desktop sidebar and mobile drawer) ─────────

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  const linkClass = (href: string) =>
    clsx(
      "flex items-center gap-3 px-3 py-2.5 rounded-medium transition-colors text-sm",
      pathname === href
        ? "bg-primary/10 text-primary font-medium"
        : "text-default-500 hover:bg-default-100 hover:text-foreground",
    );

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="mb-8 px-2 flex-shrink-0">
        <Logo />
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-7 overflow-y-auto">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="px-3 mb-2 text-xs font-semibold text-default-400 uppercase tracking-wider">
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link
                    className={linkClass(href)}
                    href={href}
                    onClick={onNavigate}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-5 border-t border-divider space-y-0.5 flex-shrink-0">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-medium text-sm text-default-500 hover:bg-default-100 hover:text-foreground transition-colors">
          <Cog6ToothIcon className="h-5 w-5 shrink-0" />
          Settings
        </button>
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-medium text-sm text-danger hover:bg-danger/10 transition-colors">
          <ArrowLeftEndOnRectangleIcon className="h-5 w-5 shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────

interface SidebarProps {
  /** Controls the mobile drawer open state */
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Desktop sidebar (always visible ≥ lg) ─────────────────────── */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-transparent border-r border-divider h-screen sticky top-0 flex-col px-4 py-6 z-50 backdrop-blur-md">
        <SidebarContent />
      </aside>

      {/* ── Mobile drawer backdrop ─────────────────────────────────────── */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* ── Mobile drawer panel ────────────────────────────────────────── */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-72 bg-background border-r border-divider flex flex-col px-4 py-6 transition-transform duration-300 ease-in-out lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Close button */}
        <button
          aria-label="Close menu"
          className="absolute top-4 right-4 p-1.5 rounded-medium text-default-500 hover:bg-default-100 transition-colors"
          onClick={onMobileClose}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>

        <SidebarContent onNavigate={onMobileClose} />
      </aside>
    </>
  );
}
