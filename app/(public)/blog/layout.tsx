import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs",
  metadataBase: new URL("https://necareerhub.vercel.app"),
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="mt-6">{children}</section>;
}
