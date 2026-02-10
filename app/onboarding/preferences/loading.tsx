import { Card, CardBody, CardHeader } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";

export default function PreferencesLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card
        isBlurred
        className="w-full max-w-2xl border border-white/10 bg-white/5 shadow-2xl"
      >
        <CardHeader className="flex flex-col gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
          {/* Progress bar skeleton */}
          <Skeleton className="h-1 w-full rounded-full bg-white/10" />

          <div className="space-y-2">
            {/* Title skeleton */}
            <Skeleton className="h-8 w-4/5 rounded-lg bg-white/10" />
            {/* Step text skeleton */}
            <Skeleton className="h-4 w-24 rounded-lg bg-white/10" />
          </div>
        </CardHeader>

        <CardBody className="gap-6 px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="space-y-4">
            {/* Label and counter skeleton */}
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-32 rounded-lg bg-white/10" />
              <Skeleton className="h-4 w-24 rounded-lg bg-white/10" />
            </div>

            {/* Description skeleton */}
            <Skeleton className="h-4 w-64 rounded-lg bg-white/10" />

            {/* Checkbox items skeleton */}
            <div className="space-y-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton
                  key={i}
                  className="h-16 w-full rounded-lg bg-white/10"
                />
              ))}
            </div>
          </div>

          {/* Buttons skeleton */}
          <div className="flex gap-3">
            <Skeleton className="h-12 flex-1 rounded-xl bg-white/10" />
            <Skeleton className="h-12 flex-1 rounded-xl bg-white/10" />
          </div>

          {/* Info box skeleton */}
          <Skeleton className="h-16 w-full rounded-lg bg-white/10" />
        </CardBody>
      </Card>
    </div>
  );
}
