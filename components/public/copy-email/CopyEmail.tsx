"use client";

import { useState } from "react";

export default function CopyEmail() {
  const email = "rushadmahmed@gmail.com";
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // fallback for old browsers
      const textarea = document.createElement("textarea");

      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <button
      className="font-medium underline decoration-dotted underline-offset-4 hover:text-primary transition-colors"
      type="button"
      onClick={handleCopy}
    >
      {copied ? "Copied ✓" : email}
    </button>
  );
}
