"use client";

import Image from "next/image";
import NextLink from "next/link";

const Logo = () => {
  return (
    <NextLink className="flex items-center gap-1" href="/">
      <Image
        priority
        alt="NE Career Hub logo"
        className="block dark:hidden"
        height={30}
        src="/logo-light.png"
        width={30}
      />
      <Image
        priority
        alt="NE Career Hub logo"
        className="hidden dark:block"
        height={30}
        src="/logo-dark.png"
        width={30}
      />
      <p className="font-bold text-inherit">NE Career Hub</p>
    </NextLink>
  );
};

export default Logo;
