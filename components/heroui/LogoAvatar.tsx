import { Avatar, AvatarProps } from "@heroui/avatar";
import Image from "next/image";
import { cn } from "@heroui/theme";

import { getOptimizedImage } from "@/utils/helpers";

import { jobAvatar } from "./primitives";

interface LogoAvatarProps extends Omit<AvatarProps, "size"> {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  width?: number;
  height?: number;
}

export const LogoAvatar = ({
  src,
  alt,
  size = "md",
  className,
  width = 80,
  height = 80,
  classNames,
  ...props
}: LogoAvatarProps) => {
  return (
    <Avatar
      alt={alt}
      className={cn(jobAvatar({ size }), className)}
      classNames={{
        base: cn("bg-content2 md:bg-white", classNames?.base),
        img: cn("object-fill", classNames?.img),
      }}
      imgProps={{
        width,
        height,
        loading: "lazy",
      }}
      radius="full"
      src={getOptimizedImage(src, width)}
      {...props}
    />
  );
};
