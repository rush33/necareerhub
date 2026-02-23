import { Avatar } from "@heroui/avatar";
import Link from "next/link";
import Image from "next/image";

import { DepartmentCardProps } from "@/types/department";

const DepartmentCard = ({ id, name, image_url }: DepartmentCardProps) => {
  return (
    <Link
      key={id}
      className="group relative rounded-2xl border border-divider bg-background p-6 transition hover:border-primary"
      href="#"
    >
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-default-200 text-default-600">
        <Avatar
          ImgComponent={Image}
          alt={name}
          className="shrink-0 w-14 h-14 sm:w-20 sm:h-20"
          classNames={{
            base: "bg-white",
            img: "object-fill",
          }}
          imgProps={{
            width: 80,
            height: 80,
            sizes: "(max-width: 640px) 56px, 80px",
          }}
          radius="full"
          src={image_url}
        />
      </div>

      <h3 className="text-lg font-semibold leading-snug line-clamp-3">
        {name}
      </h3>

      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-primary/20" />
    </Link>
  );
};

export default DepartmentCard;
