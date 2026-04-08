import Link from "next/link";
import { Button } from "@heroui/button";

import { YellowBanner } from "../banner/YellowBanner";

interface AlertsCTAProps {
  state: string;
  ctaHref?: string;
  qualification?: string;
}

export default function AlertsCTA({
  state,
  qualification,
  ctaHref = "/login",
}: AlertsCTAProps) {
  const stateLabel = state.trim() || "State";

  return (
    <YellowBanner>
      <section className="rounded-xl p-2 sm:px-6 md:flex md:justify-between ">
        <div>
          <p className="font-semibold text-lg md:text-lg">
            🔔 Don&apos;t miss <span className="font-bold">last date</span> like
            others
          </p>
          <p className="mt-1 text-default-600 text-sm md:text-md">
            {`Get ${stateLabel} govt job alerts instantly in your email`} <br />
          </p>
        </div>

        <Button
          as={Link}
          className="mt-4 bg-amber-400 text-black font-semibold"
          color="primary"
          href={ctaHref}
          radius="lg"
        >
          {qualification
            ? `Get ${qualification} Jobs in ${stateLabel} `
            : `Get ${stateLabel} Job Alerts`}
        </Button>
      </section>
    </YellowBanner>
  );
}
