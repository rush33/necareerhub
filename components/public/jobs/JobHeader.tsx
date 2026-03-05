import { Avatar } from "@heroui/avatar";
import { Chip } from "@heroui/chip";
import { Card } from "@heroui/card";
import Image from "next/image";

import { JobHeaderProps } from "@/types/job";
import { formatDate, getLabelFromValue } from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";
import { Calender, PaymentCard } from "@/components/heroui/icons";

export default function JobHeader({
  title,
  overview,
  lastDate,
  departmentName,
  departmentLogo,
  category,
  applicationFee,
}: JobHeaderProps) {
  return (
    <Card
      className="border border-default-100 rounded-xl p-4 bg-content1"
      shadow="none"
    >
      <div className="flex justify-between gap-4">
        <h1 className="flex-1 text-lg md:text-2xl font-semibold">{title}</h1>
        <Avatar
          ImgComponent={Image}
          alt={departmentName}
          className="w-16 h-16"
          classNames={{
            base: "bg-content2 md:bg-white",
            img: "object-fill",
          }}
          imgProps={{
            width: 64,
            height: 64,
            sizes: "64px",
          }}
          radius="full"
          src={departmentLogo}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        <p className="text-default-700 text-sm">Posted by: {departmentName}</p>
        <Chip size="sm" variant="flat">
          {getLabelFromValue(POST_TYPE, category)}
        </Chip>
      </div>

      <div className="flex flex-wrap gap-3 mt-4 mb-2">
        <Chip
          className="md:h-8 md:px-2 md:text-sm"
          color="danger"
          size="sm"
          startContent={<Calender />}
          variant="flat"
        >
          <span className="font-medium">Ends: {formatDate(lastDate)}</span>
        </Chip>

        <Chip
          className="md:h-8 md:px-3 md:text-sm"
          color="success"
          size="sm"
          startContent={<PaymentCard />}
          variant="flat"
        >
          <span className="font-medium">
            Fee:{" "}
            {applicationFee === 0
              ? "Free for ST/SC"
              : `₹${applicationFee} onwards`}
          </span>
        </Chip>
      </div>

      <p className="mt-2 text-[13px] md:text-sm !text-gray-700 dark:!text-white">
        {overview}
      </p>
    </Card>
  );
}
