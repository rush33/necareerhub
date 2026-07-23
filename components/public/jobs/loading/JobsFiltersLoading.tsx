"use client";

import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";

type JobsFiltersLoadingProps = {
  isStateVisible: boolean;
  isQualificationVisible: boolean;
};

const EmptySelect = () => (
  <div className="h-10 w-full rounded-xl border-2 border-default-300 bg-transparent" />
);

const EmptyCheckboxList = ({ count = 5 }: { count?: number }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="flex items-center">
        <div className="h-5 w-5 rounded-lg border-2 border-default-300 bg-transparent" />
      </div>
    ))}
  </div>
);

export default function JobsFiltersLoading({
  isStateVisible,
  isQualificationVisible,
}: JobsFiltersLoadingProps) {
  return (
    <div className="sticky top-24 space-y-6">
      <Card className="shadow-none border border-default-200 bg-background">
        <CardBody className="p-5 space-y-6">
          <div className="flex items-center gap-2 font-semibold">
            <AdjustmentsHorizontalIcon className="w-5 h-5" />
            Filters
          </div>

          <Divider />

          {isStateVisible && (
            <>
              <div>
                <p className="text-small font-bold text-default-600 mb-2 block">
                  State
                </p>

                <EmptySelect />
              </div>

              <Divider />
            </>
          )}

          <div>
            <p className="text-small font-bold text-default-600 mb-2 block">
              Job Category
            </p>

            <EmptyCheckboxList />

            {/* Reserve space for "View all categories" */}
            <div className="h-6 mt-2" />
          </div>

          {isQualificationVisible && (
            <>
              <Divider />

              <div>
                <p className="text-small font-bold text-default-600 mb-2 block">
                  Minimum Qualification
                </p>

                <EmptySelect />
              </div>
            </>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
