"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import clsx from "clsx";

import { TELEGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants/constants";

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 md:right-10 z-50 flex flex-col items-end gap-3">
      <Button
        as="a"
        className={clsx(
          "transition-all duration-300",
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none",
        )}
        color="primary"
        href={TELEGRAM_LINK}
        rel="noopener noreferrer"
        startContent={<FaTelegramPlane />}
        target="_blank"
        variant="solid"
      >
        Telegram
      </Button>

      <Button
        as="a"
        className={clsx(
          "transition-all duration-300",
          open
            ? "opacity-100 translate-y-0 bg-green-600 text-white"
            : "opacity-0 translate-y-4 pointer-events-none",
        )}
        href={WHATSAPP_LINK}
        rel="noopener noreferrer"
        startContent={<FaWhatsapp />}
        target="_blank"
        variant="shadow"
      >
        WhatsApp
      </Button>

      <Button
        className="font-medium  transition-transform duration-300 bg-green-600 dark:bg-green-600 text-white
    "
        radius="md"
        variant="solid"
        onPress={() => setOpen(!open)}
      >
        <FaWhatsapp className="w-5 h-5" /> Join
      </Button>
    </div>
  );
}
