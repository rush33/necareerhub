import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jobs For You",
  robots: {
    index: false,
    follow: false,
  },
};

export default function JobsForYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
