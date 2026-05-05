"use client";

import type { ReelJob } from "@/types/job";

import Link from "next/link";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";

interface ReelJobCardProps {
  job: ReelJob;
  baseUrl: string;
}

export default function ReelJobCard({ job, baseUrl }: ReelJobCardProps) {
  const jobHref = `${baseUrl.replace(/\/$/, "")}/job/${job.slug}`;

  return (
    <Card
      isBlurred
      className="border border-default-200 bg-background/60 backdrop-blur-md"
      shadow="none"
    >
      <CardBody className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <h2 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
          {job.title}
        </h2>

        <Button
          as={Link}
          className="w-full sm:w-auto"
          color="primary"
          href={jobHref}
          prefetch={false}
          target="_self"
        >
          View details
        </Button>
      </CardBody>
    </Card>
  );
}
