import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";

export default function LoginLoading() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full flex md:items-center">
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col md:flex-row md:items-center md:justify-between md:gap-12 md:px-12">
        {/* Marketing Section Skeleton - top on mobile, left on desktop */}
        <div className="w-full px-4 pt-8 pb-6 md:w-auto md:max-w-xl md:px-0 md:py-0">
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <Skeleton className="h-9 w-9 rounded-lg bg-white/10 md:h-12 md:w-12" />
              <Skeleton className="h-5 w-32 rounded-lg bg-white/10 md:h-6 md:w-36" />
            </div>

            <div className="pt-12 text-center md:pt-0 md:text-left">
              <div className="space-y-2">
                <Skeleton className="mx-auto h-8 w-4/5 rounded-lg bg-white/10 md:mx-0 md:h-10 md:w-full" />
                <Skeleton className="mx-auto h-8 w-3/4 rounded-lg bg-white/10 md:mx-0 md:h-10 md:w-4/5" />
              </div>

              <Skeleton className="mx-auto mt-4 h-4 w-48 rounded-lg bg-white/10 md:mx-0 md:mt-6" />

              <div className="mt-4 inline-block space-y-2 text-left md:mt-6 md:space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Skeleton className="mt-0.5 h-4 w-4 rounded bg-white/10" />
                    <Skeleton className="h-4 w-56 rounded-lg bg-white/10 md:w-72" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Login Card Skeleton - fixed bottom on mobile, right on desktop */}
        <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:static md:z-auto md:w-auto md:px-0 md:pb-0">
          <Card
            isBlurred
            className="w-full max-w-md border border-default-200 bg-white/50 dark:transparent"
            shadow="none"
          >
            <CardBody className="gap-4 p-6 sm:p-8">
              <div className="space-y-2">
                <Skeleton className="h-7 w-3/4 rounded-lg bg-white/10 sm:h-8" />
                <Skeleton className="h-4 w-48 rounded-lg bg-white/10" />
              </div>

              <Skeleton className="h-12 w-full sm:w-auto md:w-72 rounded-xl bg-white/10" />

              <div className="flex w-full items-center gap-4 py-2">
                <Skeleton className="h-px flex-1 bg-white/10" />
                <Skeleton className="h-3 w-24 rounded bg-white/10" />
                <Skeleton className="h-px flex-1 bg-white/10" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-28 rounded-lg bg-white/10" />
                <Skeleton className="h-14 w-full rounded-xl bg-white/10" />
              </div>

              <Skeleton className="h-12 w-full rounded-xl bg-white/10" />

              <Skeleton className="mx-auto h-3 w-48 rounded-lg bg-white/10" />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
