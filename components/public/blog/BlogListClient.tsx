"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Card, CardBody } from "@heroui/card";
import { CalendarIcon } from "@heroicons/react/24/outline";

import { BlogCardProps } from "@/types/blog";
import { formatDate } from "@/utils/helpers";

import QuickBlogTypePills from "../filters/QuickBlogTypePills";

interface BlogListClientProps {
  initialBlogs: BlogCardProps[];
}

export default function BlogListClient({ initialBlogs }: BlogListClientProps) {
  const searchParams = useSearchParams();
  const selectedType = searchParams?.get("type") ?? "all";

  const filteredBlogs = useMemo(() => {
    if (selectedType === "all") {
      return initialBlogs;
    }

    return initialBlogs.filter((blog) => blog.type === selectedType);
  }, [initialBlogs, selectedType]);

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex justify-start">
        <QuickBlogTypePills />
      </div>

      {filteredBlogs.length === 0 ? (
        <div className="text-center py-12 text-default-500">
          No articles found for this category.
        </div>
      ) : (
        <div className="grid gap-4 md:gap-6">
          {filteredBlogs.map((blog) => {
            const dateToFormat = blog.createdAt || blog.updatedAt;
            const formattedDate = dateToFormat
              ? formatDate(dateToFormat)
              : null;

            return (
              <Link key={blog.id} href={`/blog/${blog.slug}`}>
                <Card
                  isBlurred
                  isPressable
                  className="
                    transition-all duration-200
                    hover:scale-[1.01]
                    hover:shadow-lg
                    border border-default-200
                    bg-background/60 backdrop-blur-md
                    w-full
                  "
                  shadow="none"
                >
                  <CardBody className="p-5 flex flex-col gap-3 text-left">
                    <h2 className="text-lg md:text-xl font-semibold text-foreground leading-snug line-clamp-3">
                      {blog.title}
                    </h2>

                    {formattedDate && (
                      <div className="flex items-center gap-1.5 text-xs md:text-sm text-default-500">
                        <CalendarIcon className="h-4 w-4 shrink-0 text-default-400" />
                        <span>{formattedDate}</span>
                      </div>
                    )}
                  </CardBody>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
