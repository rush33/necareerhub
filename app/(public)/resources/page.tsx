import { Metadata } from "next";
import Link from "next/link";
import { BookOpenIcon, AcademicCapIcon, PresentationChartBarIcon } from "@heroicons/react/24/outline";

import { title } from "@/components/heroui/primitives";

const resources = [
  {
    href: "/blog",
    icon: BookOpenIcon,
    label: "Blog",
    description: "Articles, updates, and tips on government job notifications.",
  },
  {
    href: "/syllabus",
    icon: AcademicCapIcon,
    label: "Syllabus",
    description:
      "Official syllabus and common exam patterns for all major exams",
    comingSoon: true,
  },
  {
    href: "/guides",
    icon: PresentationChartBarIcon,
    label: "Guides",
    description: "Step-by-step preparation guides for popular exams.",
    comingSoon: true,
  },
];

export default async function ResourcesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className={title()}>Resources</h1>
      <p className="text-default-500 text-sm px-2 md:pt-3 md:text-base">
        Everything you need to prepare and stay ahead.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {resources.map(
          ({ href, icon: Icon, label, description, comingSoon }) => (
            <Link
              key={href}
              className={`group flex items-center gap-4 p-4 rounded-2xl border border-default-200 transition-colors ${
                comingSoon
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-default-100"
              }`}
              href={comingSoon ? "#" : href}
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0 border border-default-100 ">
                <Icon className="w-6 h-6 text-primary" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{label}</span>
                  {comingSoon && (
                    <span className="text-xs text-default-400 bg-default-100 px-2 py-0.5 rounded-full">
                      Coming soon
                    </span>
                  )}
                </div>
                <p className="text-sm text-default-500 mt-0.5">{description}</p>
              </div>
            </Link>
          ),
        )}
      </div>
    </div>
  );
}
