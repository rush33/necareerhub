"use client";

import Link from "next/link";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";

import { QUALIFICATIONS } from "@/lib/constants/qualifications";

export default function BrowseByStateQualification() {
  const pathname = usePathname() ?? "/";
  const basePath = pathname.split("/").slice(0, 2).join("/");
  const currentQualification = pathname.split("/")[2];

  return (
    <section className="w-full sm:px-6 lg:px-8 mx-auto px-3 pt-8 pb-20">
      <div className="flex items-center gap-2 mb-5">
        <MapPinIcon className="w-8 h-6" />
        <span className="text-sm md:text-xl font-bold">
          Browse by Qualification
        </span>
        <Divider className="flex-1 bg-default-400" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {QUALIFICATIONS.filter((q) => q.value !== "all").map((q) => {
          const isActive = currentQualification === q.value.replace("_", "-");

          return (
            <Link
              key={q.value}
              className="no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg w-full block"
              href={`${basePath}/${q.value.replace("_", "-")}`}
            >
              <Card
                className={[
                  "border w-full transition-all duration-150 cursor-pointer",

                  isActive
                    ? "border-primary bg-primary/10 cursor-default opacity-80 "
                    : "border-default-100 bg-content1 hover:border-default-200 hover:bg-content2",
                ].join(" ")}
                isPressable={!isActive} //TODO: disable routing when isActive
                shadow="none"
              >
                <CardBody className="flex flex-row items-center gap-2 px-3.5 py-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span className="text-sm md:text-base font-medium text-default-600 leading-snug">
                    {q.label}
                  </span>
                </CardBody>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
