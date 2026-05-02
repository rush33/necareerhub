"use client";

import { useMemo, useState } from "react";
import { Button } from "@heroui/button";
import Image from "next/image";

import { buildUpiUrl, supportConfig } from "@/config/support";

export default function DonateActions() {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const upiUrl = useMemo(() => buildUpiUrl(), []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(supportConfig.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      const textarea = document.createElement("textarea");

      textarea.value = supportConfig.upiId;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <div className="space-y-6">
      {/* Actions */}
      <div className="space-y-3">
        <Button
          as="a"
          className="w-full text-white font-medium bg-primary md:h-14"
          href={upiUrl}
          variant="shadow"
        >
          Pay with UPI app
        </Button>

        <div className="flex gap-3">
          <Button
            className="flex-1 md:h-14"
            variant="flat"
            onPress={handleCopy}
          >
            {copied ? "UPI ID copied" : "Copy UPI ID"}
          </Button>

          <Button
            className="flex-1 md:h-14"
            variant="light"
            onPress={() => setShowQr((v) => !v)}
          >
            {showQr ? "Hide QR" : "Show QR"}
          </Button>
        </div>
      </div>

      {/* UPI ID */}
      <p className="text-default-500 text-sm">
        UPI ID:{" "}
        <span className="font-medium text-foreground">
          {supportConfig.upiId}
        </span>
      </p>

      {/* QR Section */}
      {showQr && (
        <div className="border-t border-divider pt-6">
          <div className="rounded-xl border border-divider p-4 w-fit bg-content1/50">
            <Image
              alt="UPI QR code"
              className="h-64 w-64 object-contain"
              height={256}
              src={supportConfig.qrImagePath}
              width={256}
            />
          </div>
        </div>
      )}
    </div>
  );
}
