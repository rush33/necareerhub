/* eslint-disable @next/next/no-img-element */
"use client";

import NextLink from "next/link";

const Logo = () => {
  return (
    <NextLink className="flex items-center gap-1" href="/" prefetch={false}>
      <img
        alt="NE Career Hub logo"
        className="block dark:hidden h-[30px] w-[30px]"
        decoding="async"
        fetchPriority="high"
        height={30}
        src="/logo-light.webp"
        width={30}
      />

      <img
        alt="NE Career Hub logo"
        className="hidden dark:block h-[30px] w-[30px]"
        decoding="async"
        fetchPriority="high"
        height={30}
        src="/logo-dark.webp"
        width={30}
      />
      <p className="font-bold text-inherit">NE Career Hub</p>
    </NextLink>
  );
};

export default Logo;
