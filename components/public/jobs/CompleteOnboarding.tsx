import { Button } from "@heroui/button";

import { YellowBanner } from "../banner/YellowBanner";

export const CompleteOnboarding = () => (
  <YellowBanner>
    <section className="flex flex-col gap-4 rounded-xl p-3 sm:p-4 md:flex-row md:items-center md:justify-between md:px-6">
      <div className="max-w-xl">
        <p className="text-lg font-semibold">
          🔔 Get jobs that you are eligible for
        </p>

        <p className="mt-1 text-sm text-default-600">
          Add your details to your profile and we&apos;ll show you jobs you can
          apply for.
        </p>
      </div>

      <Button
        as="a"
        className="w-full bg-amber-400 font-semibold text-black sm:w-auto"
        href="/onboarding"
        radius="lg"
      >
        Complete My Profile
      </Button>
    </section>
  </YellowBanner>
);
