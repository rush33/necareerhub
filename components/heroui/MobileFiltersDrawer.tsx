"use client";
import {
  Drawer,
  DrawerContent,
  DrawerBody,
  DrawerFooter,
} from "@heroui/drawer";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Divider } from "@heroui/divider";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";

import { MobileFiltersProps } from "@/types/filters";

import StateFilter from "../public/filters/StateFilter";
import JobCategoryFilter from "../public/filters/JobCategoryFilter";
import QualificationFilter from "../public/filters/QualificationFilter";

const MobileFiltersDrawer = ({
  isDrawerOpen,
  setIsDrawerOpen,
  isStateVisible,
  isQualificationVisible,
}: MobileFiltersProps) => {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();

  const hasActiveFilters =
    searchParams?.has("state") ||
    searchParams?.has("category") ||
    searchParams?.has("qualification");

  const handleResetFilters = () => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");

    params.delete("state");
    params.delete("category");
    params.delete("qualification");
    params.delete("page");
    // params.delete("q");

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  return (
    <Drawer
      classNames={{
        wrapper: "z-[10000]",
        backdrop: "z-[9999]",
      }}
      isOpen={isDrawerOpen}
      placement="left"
      size="xs"
      onClose={() => setIsDrawerOpen(false)}
    >
      <DrawerContent>
        <DrawerBody>
          <div className="flex items-center gap-2 font-semibold my-4">
            <AdjustmentsHorizontalIcon className="w-5 h-5" />
            Filters
          </div>

          <div className="space-y-6 pb-4">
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
          </div>
        </DrawerBody>

        {hasActiveFilters && (
          <DrawerFooter className="border-t border-default-200 px-4 py-4">
            <Button
              className="w-full"
              color="primary"
              variant="solid"
              onPress={handleResetFilters}
            >
              Clear Filters
            </Button>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
};

export default MobileFiltersDrawer;
