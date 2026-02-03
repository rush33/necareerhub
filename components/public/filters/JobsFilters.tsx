"use client";
import {
  AdjustmentsHorizontalIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
// import { ArrowRightIcon } from "@heroicons/react/24/outline";
// import { Accordion, AccordionItem } from "@heroui/accordion";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Button } from "@heroui/button";

import StateFilter from "./StateFilter";
import JobCategoryFilter from "./JobCategoryFilter";
import QualificationFilter from "./QualificationFilter";

const JobsFilters = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const hasActiveFilters =
    searchParams.has("state") ||
    searchParams.has("category") ||
    searchParams.has("qualification");

  const handleResetFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("state");
    params.delete("category");
    params.delete("qualification");
    params.delete("page");

    // OPTIONAL: also clear search query
    // params.delete("q");

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  return (
    <>
      <div className="sticky top-24 space-y-6">
        <Card className="shadow-sm border border-default-200 bg-background">
          <CardBody className="p-5 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <AdjustmentsHorizontalIcon className="w-5 h-5" />
                Filters
              </div>
              {hasActiveFilters && (
                <Button
                  endContent={<XMarkIcon className="w-4 h-4" />}
                  size="sm"
                  variant="light"
                  onPress={handleResetFilters}
                >
                  Clear
                </Button>
              )}
            </div>

            <Divider />

            <div>
              <label
                className="text-small font-bold text-default-600 mb-2 block"
                htmlFor="state-filter"
              >
                State
              </label>
              <StateFilter />
            </div>

            <Divider />

            {/* <Accordion isCompact>
              <AccordionItem
                key="1"
                aria-label="Job Category"
                // indicator={<ArrowRightIcon className="w-4 h-4" />}
                title="Job Category"
              > */}
            <JobCategoryFilter />
            {/* </AccordionItem>
            </Accordion> */}

            <Divider />

            <label
              className="text-small font-bold text-default-600 mb-2 block"
              htmlFor="qualification-filter"
            >
              Minimum Qualification
            </label>
            <QualificationFilter />
          </CardBody>
        </Card>
      </div>
    </>
  );
};

export default JobsFilters;
