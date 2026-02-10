import type { ReactNode } from "react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="text-white">{children}</div>;
}
