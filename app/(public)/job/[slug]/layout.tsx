import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://necareerhub.vercel.app"),
};

export default function JobLayout({ children }: { children: React.ReactNode }) {
  return children;
}
