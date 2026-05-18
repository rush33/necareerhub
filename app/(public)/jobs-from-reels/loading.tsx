export default function LoadingJobsFromReels() {
  return (
    <main className="mx-auto w-full max-w-3xl">
      <header className="space-y-3">
        <p className="text-sm leading-relaxed text-default-600 sm:text-base">
          Please select the job you saw in the reel to view full details:
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:gap-5">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-xl border border-default-200 bg-background/60 p-5 sm:p-6"
          >
            <div className="h-5 w-3/4 rounded-md bg-default-200" />
            <div className="mt-3 h-4 w-1/2 rounded-md bg-default-200" />
          </div>
        ))}
      </section>
    </main>
  );
}
