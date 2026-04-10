import { Button } from "@heroui/button";
import Link from "next/link";
import { FaTelegram, FaWhatsapp } from "react-icons/fa";
import { HiMiniBellAlert } from "react-icons/hi2";

import { title } from "@/components/heroui/primitives";
import { TELEGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants/constants";

const Hero = () => {
  return (
    <section
      className="flex flex-col items-center justify-center gap-2 md:py-8 overflow-visible"
      id="hero"
    >
      <div className="w-full max-w-5xl sm:px-2 text-center z-10">
        <div className="guest-only px-4">
          <h1 className={title()}>
            Never miss a{" "}
            <span className="text-fuchsia-500 dark:text-fuchsia-400 tracking-tight inline font-semibold text-3xl sm:text-3xl lg:text-5xl">
              Government Job
            </span>{" "}
            deadline again.
          </h1>
          <p className="text-sm md:text-base mt-5 text-default-500 text-center leading-relaxed">
            ✉️{" "}
            <span className="dark:text-fuchsia-400 text-fuchsia-600 underline underline-offset-4 decoration-dotted decoration-fuchsia-400/50">
              Instant email
            </span>{" "}
            when a matching job is posted. <br />⏰{" "}
            <span className="dark:text-fuchsia-400 text-fuchsia-600 underline underline-offset-4 decoration-dotted decoration-fuchsia-400/50">
              Reminders
            </span>{" "}
            before last date <br />
            <span className="dark:text-white text-black font-medium underline underline-offset-4 decoration-wavy decoration-fuchsia-500/60">
              so you never miss out.
            </span>
          </p>
          <div className="w-full max-w-3xl mx-auto mt-6">
            <Button
              as={Link}
              className="
                w-full sm:w-auto
                rounded-2xl
                bg-gradient-to-r from-violet-500 to-purple-600
                text-white font-semibold
                shadow-lg shadow-violet-500/20
                hover:shadow-violet-500/40
                hover:-translate-y-0.5
                transition-all duration-200
                px-7 py-3
              "
              href="/login"
              startContent={<HiMiniBellAlert className="w-4 h-4" />}
              variant="solid"
            >
              Start getting job alerts
            </Button>
          </div>
          <p className="text-default-400 text-xs text-center mt-3">
            Free • No spam • Unsubscribe anytime
          </p>
        </div>

        <div className="auth-only">
          <div className="text-left md:text-center">
            <h2 className="text-2xl font-semibold text-foreground">
              Latest Jobs 👋
            </h2>
            <p className="text-default-500 text-sm mt-0.5">
              Stay updated via your preferred channel
            </p>
            <div className="flex items-center md:justify-center gap-3 mt-2">
              <a
                className="flex items-center gap-1.5 text-xs font-medium text-default-600 bg-default-100 hover:bg-default-200 transition-colors px-3 py-1.5 rounded-full"
                href={WHATSAPP_LINK}
                rel="noreferrer"
                target="_blank"
              >
                <FaWhatsapp className="h-3.5 w-3.5 text-green-500" />
                WhatsApp
              </a>
              <a
                className="flex items-center gap-1.5 text-xs font-medium text-default-600 bg-default-100 hover:bg-default-200 transition-colors px-3 py-1.5 rounded-full"
                href={TELEGRAM_LINK}
                rel="noreferrer"
                target="_blank"
              >
                <FaTelegram className="h-3.5 w-3.5 text-sky-500" />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
