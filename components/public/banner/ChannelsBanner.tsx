import { FaTelegram, FaWhatsapp } from "react-icons/fa";

import { TELEGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants/constants";

export const ChannelsBanner = () => (
  <div
    className="
  flex items-center justify-between gap-3 rounded-xl px-4 py-3
  bg-green-300 border border-green-400
  dark:bg-green-800/95 dark:border-green-800/95
"
  >
    <p className="text-sm dark:text-default-600">
      Stay updated — follow our{" "}
      <span className="font-semibold text-black dark:text-white">
        <a
          className="decoration-dotted underline underline-offset-4 whitespace-nowrap inline-flex items-center gap-1.5"
          href={TELEGRAM_LINK}
          rel="noreferrer"
          target="_blank"
        >
          <FaTelegram className="h-4 w-4" />
          Telegram
        </a>
      </span>
      {" or "}
      <span className="font-semibold text-black dark:text-white">
        <a
          className="decoration-dotted underline underline-offset-4 whitespace-nowrap inline-flex items-center gap-1.5"
          href={WHATSAPP_LINK}
          rel="noreferrer"
          target="_blank"
        >
          <FaWhatsapp className="h-4 w-4" />
          WhatsApp
        </a>
      </span>
      {" channels. "}
    </p>
  </div>
);
