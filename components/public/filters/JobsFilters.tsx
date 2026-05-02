"use client";
import {
  AdjustmentsHorizontalIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Button } from "@heroui/button";
import { usePostHog } from "posthog-js/react";

import StateFilter from "./StateFilter";
import JobCategoryFilter from "./JobCategoryFilter";
import QualificationFilter from "./QualificationFilter";

const JobsFilters = ({
  isStateVisible,
  isQualificationVisible,
}: {
  isStateVisible: boolean;
  isQualificationVisible: boolean;
}) => {
  const posthog = usePostHog();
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

    // also clear search query
    // params.delete("q");

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
    posthog.capture("jobs_filter_cleared");
  };

  return (
    <>
      <div className="sticky top-24 space-y-6">
        <Card className="shadow-none border border-default-200 bg-background">
          <CardBody className="p-5 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <AdjustmentsHorizontalIcon className="w-5 h-5" />
                Filters
              </div>
              {hasActiveFilters && (
                <Button
                  color="primary"
                  endContent={<XMarkIcon className="w-4 h-4" />}
                  size="sm"
                  variant="ghost"
                  onPress={handleResetFilters}
                >
                  Clear
                </Button>
              )}
            </div>

            <Divider />
            {isStateVisible && (
              <>
                <StateFilter />
                <Divider />
              </>
            )}
            <JobCategoryFilter />

            {isQualificationVisible && (
              <>
                <Divider />
                <QualificationFilter />
              </>
            )}
          </CardBody>
        </Card>
      </div>
    </>
  );
};

export default JobsFilters;
