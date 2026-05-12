"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { MapPinIcon } from "@heroicons/react/24/outline";

import { STATES_SLUGS } from "@/lib/constants/states";

export default function BrowseByStates() {
  const pathname = usePathname() ?? "/";

  const currentState = pathname.split("/")[1]?.replace("-govt-jobs", "");

  return (
    <section className="w-full sm:px-6 lg:px-8 mx-auto px-3 pt-8 pb-20">
      <div className="flex items-center gap-2 mb-5">
        <MapPinIcon className="w-8 h-6" />
        <span className="text-sm md:text-xl font-bold">Browse by State</span>
        <Divider className="flex-1 bg-default-400" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {STATES_SLUGS.map((state) => {
          const isActive = currentState === state.slug;

          const cardContent = (
            <Card
              className={[
                "border w-full transition-all duration-150",

                isActive
                  ? "border-primary bg-primary/10 cursor-default opacity-80"
                  : "border-default-100 bg-content1 hover:border-default-200 hover:bg-content2 cursor-pointer",
              ].join(" ")}
              isPressable={!isActive}
              shadow="none"
            >
              <CardBody className="flex flex-row items-center gap-2 px-3.5 py-3">
                <span
                  className={[
                    "w-1.5 h-1.5 rounded-full shrink-0",
                    isActive ? "bg-primary" : "bg-blue-600",
                  ].join(" ")}
                />
                <span
                  className={[
                    "text-sm md:text-base font-medium leading-snug text-default-600",
                  ].join(" ")}
                >
                  {state.name}
                </span>
              </CardBody>
            </Card>
          );

          if (isActive) {
            return (
              <div
                key={state.slug}
                className="no-underline rounded-lg w-full block"
              >
                {cardContent}
              </div>
            );
          }

          return (
            <Link
              key={state.slug}
              className="no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg w-full block"
              href={`/${state.slug}-govt-jobs`}
            >
              {cardContent}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
