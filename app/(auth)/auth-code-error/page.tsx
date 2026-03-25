import Link from "next/link";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login Error",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AuthCodeErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card
        isBlurred
        className="w-full max-w-lg border border-white/10 bg-white/5 shadow-2xl"
      >
        <CardHeader className="flex flex-col gap-2 text-center">
          <h1 className="text-2xl font-bold text-white">
            Sign-in link expired or invalid
          </h1>
          <p className="text-sm text-white/60">
            This can happen if the link opened in background or has expired.
          </p>
        </CardHeader>

        <CardBody className="space-y-6 text-center">
          <p className="text-sm text-white/70">
            Please go back and sign in again to get a fresh link.
          </p>

          <div className="flex flex-col gap-3">
            <Button as={Link} color="secondary" href="/login" size="lg">
              Go back to Sign in
            </Button>

            <Button
              as={Link}
              className="border-white/10 text-white"
              href="/"
              size="lg"
              variant="bordered"
            >
              Return to Home
            </Button>
          </div>

          <p className="text-xs text-white/50">
            If the problem keeps happening, try signing in with Google instead.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
