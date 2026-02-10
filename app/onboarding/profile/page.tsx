"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Progress } from "@heroui/progress";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

import { saveProfile } from "./actions";

export default function ProfilePage() {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    setError("");
    startTransition(async () => {
      try {
        await saveProfile(formData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      }
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card
        isBlurred
        className="w-full max-w-xl border border-white/10 bg-white/5 shadow-2xl"
      >
        <CardHeader className="flex flex-col gap-3 md:gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
          <Progress className="w-full" color="secondary" size="sm" value={50} />
          <div className="pt-4">
            <h1 className="text-2xl font-bold text-white md:text-3xl">
              Tell us about yourself
            </h1>
          </div>
        </CardHeader>

        <CardBody className="gap-6 px-6 pb-6 sm:px-8 sm:pb-8">
          <form action={onSubmit} className="space-y-6">
            <div className="space-y-4">
              <Input
                isRequired
                classNames={{
                  inputWrapper:
                    "border-white/10 bg-black/40 focus-within:border-violet-500",
                  label: "text-white/70 text-sm",
                }}
                label="Full Name"
                name="name"
                size="lg"
                variant="bordered"
              />

              <Input
                isDisabled
                classNames={{
                  inputWrapper: "border-white/10 bg-black/20",
                  input: "text-white/60 text-sm",
                  label: "text-white/70 text-sm",
                }}
                label="Email Address"
                size="lg"
                value="Fetched from your account"
                variant="bordered"
              />
            </div>

            {error && (
              <div className="flex items-center justify-between rounded-lg border border-red-500/20 bg-red-500/10 p-3">
                <p className="text-sm text-red-400">{error}</p>
                <Button
                  as={Link}
                  href="/login"
                  startContent={<ArrowLeftIcon className="h-4 w-4" />}
                  variant="light"
                >
                  Go back to Login
                </Button>
              </div>
            )}

            <Button
              className="w-full mt-2"
              color="secondary"
              isLoading={isPending}
              size="md"
              type="submit"
            >
              Continue
            </Button>
          </form>

          <p className="text-xs text-white/50 text-center">
            🔒 Your information is secure and only used for job alerts
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
