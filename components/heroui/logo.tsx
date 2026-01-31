"use client";

import Image from "next/image";
import NextLink from "next/link";

const Logo = () => {
  return (
    <NextLink className="flex items-center gap-1" href="/">
      <Image
        src="/logo-light.png"
        alt="NE Careers"
        width={30}
        height={30}
        className="block dark:hidden"
        priority
      />
      <Image
        src="/logo-dark.png"
        alt="NE Careers"
        width={30}
        height={30}
        className="hidden dark:block"
        priority
      />
      <p className="font-bold text-inherit">NE CareerX</p>
    </NextLink>
  );
};

export default Logo;
