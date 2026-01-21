import Link from "next/link";
import { Chip } from "@heroui/chip";
import { Button } from "@heroui/button";
import { Avatar } from "@heroui/avatar";
import { JobCardProps } from "@/types/job";
import { BookmarkIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { formatDate } from "@/utils/formatDate";

const JobCard = ({
  id,
  title,
  category,
  lastDate,
  departmentLogo,
  departmentName,
}: JobCardProps) => {
  return (
    <Link href={`/job/${id}`}>
      <div className="hidden md:flex items-center justify-between border border-default-200 rounded-xl my-2 p-4 sm:p-5 pb-1 bg-content1 hover:bg-content2 cursor-pointer transition-colors">
        <div className="flex items-start justify-between gap-4">
          <Avatar
            src={departmentLogo}
            alt="Airports Authority of India"
            radius="sm"
            className="shrink-0 w-14 h-14 sm:w-20 sm:h-20"
            classNames={{
              base: "bg-content2",
              img: "object-fill",
            }}
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>

            <div className="flex flex-wrap items-center gap-2 mt-2">
              <p className="text-sm text-default-600">
                Posted by: {departmentName}
              </p>
              <Chip size="sm" variant="flat">
                {category}
              </Chip>
            </div>

            <span className="block mt-2 text-sm text-danger-600 font-medium">
              Last date: {formatDate(lastDate)}
            </span>
          </div>
        </div>

        <Button
          size="sm"
          variant="light"
          endContent={<ArrowRightIcon className="h-3 w-3" />}
        >
          View details
        </Button>
      </div>

      {/* Mobile version */}
      <div className="flex md:hidden flex-col border border-default-200 rounded-xl my-2 p-4 pb-1 bg-content1 hover:bg-content2 cursor-pointer transition-colors">
        <div className="flex items-start gap-3">
          <Avatar
            src={departmentLogo}
            alt="Airports Authority of India"
            radius="sm"
            className="shrink-0 w-12 h-12"
            classNames={{
              base: "bg-content2",
              img: "object-fill",
            }}
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-foreground">{title}</h3>
            <p className="text-xs text-default-600 mt-1">{departmentName}</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 mt-3">
          <Chip size="sm" variant="flat">
            {category}
          </Chip>
          <Chip size="sm" color="danger" variant="bordered">
            Last Date: {formatDate(lastDate)}
          </Chip>
        </div>
        <Button
          size="sm"
          variant="light"
          endContent={<ArrowRightIcon className="h-3 w-3" />}
          className="mt-1 font-medium text-default-600"
        >
          View details
        </Button>
      </div>
    </Link>
  );
};

export default JobCard;
