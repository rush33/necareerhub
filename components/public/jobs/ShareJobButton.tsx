"use client";

import { Button } from "@heroui/button";
import { useState } from "react";
import { FaCheck, FaShareAlt } from "react-icons/fa";

type ShareJobButtonProps = {
  title: string;
  overview: string;
  fullWidth?: boolean;
  className?: string;
  variant: "desktop" | "mobile";
};

export default function ShareJobButton({
  title,
  overview,
  fullWidth = false,
  className = "",
  variant,
}: ShareJobButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, text: overview, url });
      } catch {
        // user cancelled the share sheet — no action needed
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // clipboard write failed — silently ignore
      }
    }
  };

  return (
    <Button
      className={className}
      fullWidth={fullWidth}
      startContent={copied ? <FaCheck size={16} /> : <FaShareAlt size={16} />}
      variant={
        variant === "desktop"
          ? "bordered"
          : variant === "mobile"
            ? "light"
            : "shadow"
      }
      onPress={handleShare}
      size="sm"
    
    >
      {copied ? "Link copied" : "Share this job"}
    </Button>
  );
}
