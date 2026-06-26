import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";

export default function BlogCardSkeleton() {
  return (
    <Card
      isBlurred
      className="border border-default-200 bg-background/60 backdrop-blur-md"
      shadow="none"
    >
      <CardBody className="p-5 space-y-3">
        {/* Title Skeleton */}
        <Skeleton className="h-6 w-4/5 rounded-lg md:h-7" />
        <Skeleton className="h-6 w-3/5 rounded-lg md:h-7" />

        {/* Date / Icon Wrapper Skeleton */}
        <div className="flex items-center gap-1.5 pt-1">
          <Skeleton className="h-4 w-4 rounded shrink-0" />
          <Skeleton className="h-4 w-24 rounded-md" />
        </div>
      </CardBody>
    </Card>
  );
}
