import {
  ArrowLeftIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { button as buttonStyles } from "@heroui/theme";

import { title } from "@/components/heroui/primitives";

const NotFound = ({ label }: { label: string }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 space-y-3 text-center">
      <ExclamationTriangleIcon className="h-12 w-12" />
      <h2 className={title({ size: "sm" })}>{label} not found</h2>

      <p className=" text-gray-600">
        The item you’re looking for may have been expired or the link is
        incorrect.
      </p>

      <Link
        className={buttonStyles({
          color: "primary",
          radius: "full",
          variant: "flat",
        })}
        href="/"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Go back to home
      </Link>
    </div>
  );
};

export default NotFound;
