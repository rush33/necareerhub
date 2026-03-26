"use client";

import { useCallback, useState, useEffect } from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";

import { createClient } from "@/lib/supabase/client";
import { GoogleIcon } from "@/components/heroui/icons";

import { OTPInput } from "./OTPInput";

const supabase = createClient();
const redirectOrigin =
  typeof window !== "undefined" ? window.location.origin : "";

type MessageStatus = "success" | "error";
type Step = "email" | "otp";

const RESEND_COOLDOWN = 30;

export default function LoginCard() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [emailError, setEmailError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [message, setMessage] = useState<{
    text: string;
    status: MessageStatus;
  } | null>(null);

  // Countdown timer for resend cooldown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);

    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const sendOtp = useCallback(async (emailToSend: string) => {
    const { error } = await supabase.auth.signInWithOtp({
      email: emailToSend,
      options: {
        emailRedirectTo: `${redirectOrigin}/confirm`,
        shouldCreateUser: true,
      },
    });

    return error;
  }, []);

  const handleSendOtp = useCallback(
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

      const error = await sendOtp(email);

      setLoading(false);

      if (error) {
        setMessage({
          text: "Failed to send OTP. Please try again.",
          status: "error",
        });

        return;
      }

      setStep("otp");
      setResendCooldown(RESEND_COOLDOWN);
      setMessage({
        text: `Check your inbox (or spam).`,
        status: "success",
      });
    },
    [email, sendOtp],
  );

  const handleResendOtp = useCallback(async () => {
    setMessage(null);
    setOtpError("");
    setOtp("");
    setResendCooldown(RESEND_COOLDOWN);

    const error = await sendOtp(email);

    if (error) {
      setMessage({
        text: "Failed to resend OTP. Please try again.",
        status: "error",
      });

      return;
    }

    setMessage({ text: "New code sent! Check your inbox.", status: "success" });
  }, [email, sendOtp]);

  // const handleVerifyOtp = useCallback(
  //   async (e: React.FormEvent) => {
  //     e.preventDefault();

  //     if (otp.length !== 6) {
  //       setOtpError("Enter the 6-digit code from your email");

  //       return;
  //     }

  //     setLoading(true);
  //     setOtpError("");
  //     setMessage(null);

  //     const { error } = await supabase.auth.verifyOtp({
  //       email,
  //       token: otp,
  //       type: "email",
  //     });

  //     if (error) {
  //       setOtpError(error.message || "Invalid code. Please try again.");
  //       setLoading(false);

  //       return;
  //     }

  //     window.location.href = `${redirectOrigin}/confirm`;
  //   },
  //   [email, otp],
  // );

  const handleVerifyOtp = useCallback(
    async (otp: string) => {
      setLoading(true);
      setOtpError("");
      setMessage(null);

      const { error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: "email",
      });

      if (error) {
        setOtpError(error.message || "Invalid code. Please try again.");
        setLoading(false);

        return;
      }

      window.location.href = `${redirectOrigin}/confirm`;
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
          <h2 className="hidden md:block text-xl font-semibold sm:text-2xl">
            Welcome to NE Career Hub
          </h2>
          <p className="text-sm mt-1 md:mt-3 text-default-600">
            {step === "email"
              ? "Create account with Google or email OTP"
              : `Enter the 6-digit code sent to ${email}`}
          </p>
        </div>

        {step === "email" && (
          <>
            <Button
              className="border-small border-gray-400 bg-white font-medium text-black"
              size="lg"
              startContent={<GoogleIcon />}
              type="button"
              onPress={handleGoogle}
            >
              Continue with Google
            </Button>

            <div className="flex w-full items-center gap-4 py-2">
              <div className="h-px flex-1 bg-black/20 dark:bg-white/10" />
              <span className="text-xs">OR</span>
              <div className="h-px flex-1 bg-black/20 dark:bg-white/10" />
            </div>

            <form noValidate className="space-y-4" onSubmit={handleSendOtp}>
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
                Send OTP
              </Button>
            </form>
          </>
        )}

        {step === "otp" && (
          <div className="space-y-4">
            <OTPInput
              hasError={!!otpError}
              onComplete={handleVerifyOtp}
              disabled={loading}
            />
            {otpError && (
              <p className="text-sm text-danger-500 text-center">{otpError}</p>
            )}
            {/* {loading && (
              <p className="text-sm text-default-500 text-center">
                Verifying code...
              </p>
            )} */}

            {loading && (
              <div className="flex justify-center">
                <span className="text-xs md:text-sm text-default-500">
                  Verifying, please wait...
                </span>
              </div>
            )}

            {/* Resend + back row */}
            <div className="flex items-center justify-between">
              <Button
                size="sm"
                type="button"
                variant="light"
                onPress={() => {
                  setStep("email");
                  setOtp("");
                  setOtpError("");
                  setMessage(null);
                  setResendCooldown(0);
                }}
              >
                ← Use different email
              </Button>

              <Button
                isDisabled={resendCooldown > 0}
                size="sm"
                type="button"
                variant="light"
                onPress={handleResendOtp}
              >
                {resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : "Resend code"}
              </Button>
            </div>
          </div>
        )}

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
