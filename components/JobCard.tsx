import Link from "next/link";
import { Chip } from "@heroui/chip";
import { Button } from "@heroui/button";
import { Avatar } from "@heroui/avatar";
import { JobCardProps } from "@/types/job";
import { BookmarkIcon } from "@heroicons/react/24/outline";
import { formatDate, timeAgo } from "@/utils/formatDate";

const JobCard = ({
  id,
  title,
  category,
  lastDate,
  createdAt,
  departmentLogo,
  departmentName,
}: JobCardProps) => {
  return (
    <Link href={`/job/${id}`}>
      <div className="border border-default-200 rounded-xl my-6 lg:mx-14 p-4 sm:p-5 bg-content1 hover:bg-content2 cursor-pointer transition-colors">
        <div className="flex items-start justify-between gap-4">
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
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-default-500">
            Updated {timeAgo(createdAt)}
          </span>

          <Button
            size="sm"
            variant="light"
            startContent={<BookmarkIcon className="h-4 w-4" />}
          >
            Save
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
