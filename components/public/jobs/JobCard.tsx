import Link from "next/link";
import Image from "next/image";
import { Chip } from "@heroui/chip";
import { Button } from "@heroui/button";
import { Avatar } from "@heroui/avatar";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Card } from "@heroui/card";

import { JobCardProps } from "@/types/job";
import { formatDate, getLabelFromValue } from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";

const JobCard = ({
  slug,
  title,
  category,
  lastDate,
  departmentLogo,
  departmentName,
  isActive,
}: JobCardProps) => {
  const categoryLabel = getLabelFromValue(POST_TYPE, category);
  const formattedDate = formatDate(lastDate);

  return (
    <Card
      isBlurred
      as={Link}
      className="flex flex-col md:flex-row md:items-center md:justify-between border border-default-200 rounded-xl my-2 p-4 sm:p-5 pb-1 bg-content1/60 hover:bg-content2 cursor-pointer transition-colors data-[disabled=true]:pointer-events-none data-[disabled=true]:select-none"
      href={`/job/${slug}`}
      isDisabled={!isActive}
      shadow="none"
    >
      <div className="flex items-start gap-3 md:gap-4">
        <Avatar
          ImgComponent={Image}
          alt={departmentName}
          className="shrink-0 w-12 h-12 md:w-14 md:h-14 sm:md:w-20 sm:md:h-20"
          classNames={{
            base: "bg-content2 md:bg-white",
            img: "object-fill",
          }}
          imgProps={{
            width: 80,
            height: 80,
            sizes: "80px",
          }}
          radius="full"
          src={departmentLogo}
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            {title}
            {!isActive && (
              <Chip
                className="ml-4 md:h-8 md:px-2 md:text-sm"
                color="danger"
                size="sm"
                variant="flat"
              >
                <span className="font-medium">Job Expired</span>
              </Chip>
            )}
          </h3>

          <div className="hidden md:flex flex-wrap items-center gap-2 mt-2">
            <p className="text-sm text-default-600">
              Posted by: {departmentName}
            </p>
            <Chip size="sm" variant="flat">
              {categoryLabel}
            </Chip>
          </div>

          <span className="hidden md:block mt-2 text-sm text-danger-600 font-medium">
            Last date: {formattedDate}
          </span>
        </div>
      </div>

      {/* Mobile metadata */}
      <div className="flex md:hidden items-center justify-between gap-2 mt-3">
        <span className="text-xs text-danger-600 font-medium">
          Last Date: {formattedDate}
        </span>
        <Chip size="sm" variant="flat">
          {categoryLabel}
        </Chip>
      </div>

      <Button
        as="div"
        className="mt-1 md:mt-0 font-medium text-default-600 md:font-normal pointer-events-none"
        endContent={<ArrowRightIcon className="h-3 w-3" />}
        size="sm"
        variant="light"
      >
        View details
      </Button>
    </Card>
  );
};

export default JobCard;
