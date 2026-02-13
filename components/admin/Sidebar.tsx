"use client";

import {
  BriefcaseIcon,
  PlusIcon,
  BuildingOffice2Icon,
  Cog6ToothIcon,
  ArrowLeftEndOnRectangleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Card } from "@heroui/card";

import Logo from "../heroui/logo";

export default function Sidebar() {
  const pathname = usePathname();

  const getLinkClasses = (href: string) => {
    const isActive = pathname === href;

    return clsx(
      "flex items-center gap-3 px-3 py-2 rounded-medium transition-colors",
      isActive
        ? "bg-primary/10 text-primary font-medium"
        : "text-default-500 hover:bg-default-100 hover:text-foreground",
    );
  };

  return (
    // CHANGE 1: h-screen + sticky top-0
    // This pins the sidebar to the viewport height and sticks it to the top
    <aside className="w-64 bg-transparent border-r border-divider h-screen sticky top-0 px-4 py-6 flex flex-col z-50 backdrop-blur-md">
      <Card
        className="bg-transparent backdrop-blur-md border-none"
        shadow="none"
      >
        {/* Logo - Stays fixed at top */}
        <div className="mb-10 px-2 flex-shrink-0">
          <Logo />
        </div>

        {/* Navigation - CHANGE 2: overflow-y-auto 
          If the menu gets long, only THIS section scrolls. 
          scrollbar-hide is optional if you want a cleaner look. */}
        <nav className="flex-1 space-y-8 overflow-y-auto">
          {/* Section: Job Listings */}
          <div>
            <p className="px-3 mb-2 text-xs font-semibold text-default-400 uppercase tracking-wider">
              Job Listings
            </p>
            <ul className="space-y-1">
              <li>
                <Link
                  className={getLinkClasses("/admin/jobs")}
                  href="/admin/jobs"
                >
                  <BriefcaseIcon className="h-5 w-5" />
                  All Jobs
                </Link>
              </li>
              <li>
                <Link
                  className={getLinkClasses("/admin/jobs/new")}
                  href="/admin/jobs/new"
                >
                  <PlusIcon className="h-5 w-5" />
                  Add New Job
                </Link>
              </li>
            </ul>
          </div>

          {/* Section: Departments */}
          <div>
            <p className="px-3 mb-2 text-xs font-semibold text-default-400 uppercase tracking-wider">
              Departments
            </p>
            <ul className="space-y-1">
              <li>
                <Link
                  className={getLinkClasses("/admin/departments")}
                  href="/admin/departments"
                >
                  <BuildingOffice2Icon className="h-5 w-5" />
                  All Departments
                </Link>
              </li>
              <li>
                <Link
                  className={getLinkClasses("/admin/departments/new")}
                  href="/admin/departments/new"
                >
                  <PlusIcon className="h-5 w-5" />
                  Add New Department
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="mt-auto pt-6 border-t border-divider w-full space-y-1 flex-shrink-0">
          <button className="flex w-full items-center gap-3 px-3 py-2 rounded-medium text-default-500 hover:bg-default-100 hover:text-foreground transition-colors">
            <Cog6ToothIcon className="h-5 w-5" />
            Settings
          </button>

          <button className="flex w-full items-center gap-3 px-3 py-2 rounded-medium text-danger hover:bg-danger/10 transition-colors">
            <ArrowLeftEndOnRectangleIcon className="h-5 w-5" />
            Logout
          </button>
        </div>
      </Card>
    </aside>
  );
}
