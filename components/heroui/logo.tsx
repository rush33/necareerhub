"use client";

import NextLink from "next/link";

import { useAuth } from "@/components/auth/AuthProvider";

type LogoProps = {
  href?: string;
};

const Logo = ({ href: hrefOverride }: LogoProps) => {
  const { isAuthenticated } = useAuth();

  const href =
    hrefOverride ?? (isAuthenticated === true ? "/jobs-for-you" : "/");

  return (
    <NextLink className="flex items-center gap-1" href={href} prefetch={false}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="NE Career Hub logo"
        className="block dark:hidden h-[30px] w-[30px]"
        decoding="async"
        height={30}
        src="/logo-light.webp"
        width={30}
      />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="NE Career Hub logo"
        className="hidden dark:block h-[30px] w-[30px]"
        decoding="async"
        height={30}
        src="/logo-dark.webp"
        width={30}
      />
      <p className="font-bold text-inherit">NE Career Hub</p>
    </NextLink>
  );
};

export default Logo;
