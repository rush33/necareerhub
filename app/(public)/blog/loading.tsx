import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";

import { title } from "@/components/heroui/primitives";

export default function BlogsLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 space-y-6">
      <h1 className={title()}>Blog</h1>

      <div className="grid gap-4 mt-10">
        {/* Generate 6 skeleton cards */}
        {[...Array(6)].map((_, index) => (
          <Card
            key={index}
            isBlurred
            className="
              border border-default-200
              bg-background/60 backdrop-blur-md
            "
          >
            <CardBody className="p-5 space-y-3">
              {/* Title Skeleton */}
              <div className="space-y-2">
                <Skeleton className="h-5 w-4/5 rounded-lg md:h-6" />
                <Skeleton className="h-5 w-2/3 rounded-lg md:hidden" />
              </div>

              {/* Author Info Skeleton */}
              <div className="flex items-center gap-3">
                <Skeleton className="hidden h-8 w-8 rounded-full md:block" />
                <Skeleton className="h-4 w-32 rounded-lg" />
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
