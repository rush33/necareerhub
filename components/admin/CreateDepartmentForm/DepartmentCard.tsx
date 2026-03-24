import Link from "next/link";

import { DepartmentCardProps } from "@/types/department";
import { LogoAvatar } from "@/components/heroui/LogoAvatar";

const DepartmentCard = ({ id, name, image_url }: DepartmentCardProps) => {
  return (
    <Link
      key={id}
      className="group relative rounded-2xl border border-divider bg-background p-6 transition hover:border-primary"
      href="#"
    >
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-default-200 text-default-600">
        <LogoAvatar alt={name} size="xl" src={image_url} />
      </div>

      <h3 className="text-lg font-semibold leading-snug line-clamp-3">
        {name}
      </h3>

      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-primary/20" />
    </Link>
  );
};

export default DepartmentCard;
