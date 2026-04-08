import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";

export default function BlogCardSkeleton() {
  return (
    <Card
      isBlurred
      // We keep the exact structural and background classes so it visually matches
      // the real card before the data hydrates. We remove the hover effects.
      className="border border-default-200 bg-background/60 backdrop-blur-md"
      shadow="none"
    >
      <CardBody className="p-5 space-y-3">
        {/* Title Skeleton - maps to text-lg md:text-xl */}
        <Skeleton className="h-6 w-4/5 rounded-lg md:h-7" />

        {/* Optional: Add a second line for the title skeleton since titles often wrap */}
        <Skeleton className="h-6 w-3/5 rounded-lg md:h-7" />

        {/* Author Info Wrapper */}
        <div className="flex items-center gap-2 pt-1">
          {/* Avatar Skeleton - maps to h-8 w-8 */}
          <Skeleton className="h-8 w-8 rounded-full shrink-0" />

          {/* Author Name Skeleton - maps to text-sm */}
          <Skeleton className="h-4 w-28 rounded-md" />
        </div>
      </CardBody>
    </Card>
  );
}
