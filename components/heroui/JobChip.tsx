import { Chip, ChipProps } from "@heroui/chip";
import { cn } from "@heroui/theme";

import { Calender, PaymentCard } from "./icons";

interface JobChipProps extends ChipProps {
  type: "date" | "fee" | "category" | "expired" | "payScale";
  label: string;
}

export const JobChip = ({ type, label, className, ...props }: JobChipProps) => {
  const config = {
    date: {
      color: "danger" as const,
      startContent: <Calender />,
      className: "md:h-8 md:px-2 md:text-sm",
    },
    fee: {
      color: "primary" as const,
      startContent: <PaymentCard />,
      className: "md:h-8 md:px-3 md:text-sm",
    },
    payScale: {
      color: "success" as const,
      startContent: <PaymentCard />,
      className: "md:h-8 md:px-3 md:text-sm",
    },
    category: {
      color: "default" as const,
      className: "text-[10px] md:text-xs",
    },
    expired: {
      color: "danger" as const,
      className: "ml-4 md:h-8 md:px-2 md:text-sm",
    },
  }[type];

  return (
    <Chip
      className={cn(config.className, className)}
      color={config.color}
      size="sm"
      startContent={config.startContent}
      variant="flat"
      {...props}
    >
      <span className="font-medium">{label}</span>
    </Chip>
  );
};
