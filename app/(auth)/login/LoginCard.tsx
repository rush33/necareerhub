"use client";

import { useMemo, useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";

import { createClient } from "@/lib/supabase/client";
import { GoogleIcon } from "@/components/heroui/icons";

export default function LoginCard() {
  const supabase = useMemo(() => createClient(), []);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const isValidEmail = email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail) return;

    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${location.origin}/confirm`,
      },
    });

    if (error) {
      setMessage("Failed to send magic link. Please try again.");
    } else {
      setMessage("Check your email for the magic link!");
    }
    setLoading(false);
  }

  async function handleGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/confirm`,
        queryParams: {
          // Forces the account picker to show every time (optional but helpful for testing)
          prompt: "select_account",
        },
      },
    });

    if (error) {
      setMessage("Failed to sign in with Google. Please try again.");
    }
  }

  return (
    <Card
      isBlurred
      className="w-full max-w-md border border-white/10 bg-white/5 shadow-2xl"
    >
      <CardBody className="gap-4 p-6 sm:p-8">
        <div>
          <h2 className="hidden md:block text-xl font-semibold text-white sm:text-2xl">
            Welcome to NE Career Hub
          </h2>
          <p className="mt-1 text-sm text-white/60">
            Create account with Google or email link
          </p>
        </div>

        <Button
          className="border-small border-zinc-700 bg-white font-medium text-black"
          size="lg"
          startContent={<GoogleIcon />}
          type="button"
          onPress={handleGoogle}
        >
          Continue with Google
        </Button>

        <div className="flex w-full items-center gap-4 py-2">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/40">OR EMAIL LINK</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form className="space-y-4" onSubmit={handleMagicLink}>
          <Input
            classNames={{
              inputWrapper:
                "border-white/10 bg-black/40 focus-within:border-violet-500",
              input: "text-white",
            }}
            label="Email address"
            type="email"
            value={email}
            variant="bordered"
            onValueChange={setEmail}
          />

          <Button
            className="w-full"
            color="secondary"
            isDisabled={!isValidEmail}
            isLoading={loading}
            type="submit"
          >
            Send Magic Link →
          </Button>
        </form>

        {message && (
          <p
            className={`text-center text-sm ${
              message.includes("Check") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        <p className="text-center text-xs text-white/50">
          🔒 Secure & passwordless access
        </p>
      </CardBody>
    </Card>
  );
}
