"use client";

import { useCallback, useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";

import { createClient } from "@/lib/supabase/client";
import { GoogleIcon } from "@/components/heroui/icons";

const supabase = createClient();
const redirectOrigin =
  typeof window !== "undefined" ? window.location.origin : "";

type MessageStatus = "success" | "error";

export default function LoginCard() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    status: MessageStatus;
  } | null>(null);

  const handleMagicLink = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!isValidEmail) {
        setEmailError("Email is not valid");

        return;
      }

      setLoading(true);
      setMessage(null);
      setEmailError("");

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${redirectOrigin}/confirm` },
      });

      setMessage(
        error
          ? {
              text: "Failed to send magic link. Please try again.",
              status: "error",
            }
          : {
              text: "Check your email (or spam folder) for the magic link!",
              status: "success",
            },
      );
      setLoading(false);
    },
    [email],
  );

  const handleGoogle = useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${redirectOrigin}/confirm`,
        queryParams: { prompt: "select_account" },
      },
    });

    if (error) {
      setMessage({
        text: "Failed to sign in with Google. Please try again.",
        status: "error",
      });
    }
  }, []);

  return (
    <Card
      isBlurred
      className="w-full max-w-md border border-default-200 bg-white/50 dark:transparent"
      shadow="none"
    >
      <CardBody className="gap-4 p-6 sm:p-8">
        <div>
          <h2 className="hidden md:block text-xl font-semibold  sm:text-2xl">
            Welcome to NE Career Hub
          </h2>
          <p className="text-sm mt-1 text-default-600">
            Create account with Google
            {/* or email link */}
          </p>
        </div>

        <Button
          className="border-small border-gray-400 bg-white font-medium text-black"
          size="lg"
          startContent={<GoogleIcon />}
          type="button"
          onPress={handleGoogle}
        >
          Continue with Google
        </Button>

        {/* <div className="flex w-full items-center gap-4 py-2">
          <div className="h-px flex-1 bg-black/20 dark:bg-white/10" />
          <span className="text-xs ">OR</span>
          <div className="h-px flex-1 bg-black/20 dark:bg-white/10" />
        </div> */}

        {/* <form noValidate className="space-y-4" onSubmit={handleMagicLink}>
          <Input
            classNames={{
              inputWrapper:
                "border border-default-400 focus-within:border-violet-500",
            }}
            errorMessage={emailError || " "}
            isInvalid={!!emailError}
            label="Email address"
            type="email"
            value={email}
            variant="bordered"
            onValueChange={(val) => {
              setEmail(val);
              if (emailError) setEmailError("");
            }}
          />

          <Button
            className="w-full"
            color="secondary"
            isLoading={loading}
            type="submit"
          >
            Send Login Link
          </Button>
        </form> */}

        {message && (
          <p
            className={`text-center text-xs ${
              message.status === "success" ? "text-green-500" : "text-red-400"
            }`}
          >
            {message.text}
          </p>
        )}

        <p className="text-center text-xs text-default-600">
          🔒 Secure & passwordless access
        </p>
      </CardBody>
    </Card>
  );
}
