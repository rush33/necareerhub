import { Button } from "@heroui/button";
import { FaWhatsapp } from "react-icons/fa";
import { HiMiniBellAlert } from "react-icons/hi2";
import Link from "next/link";

import { title } from "@/components/heroui/primitives";
import { WHATSAPP_LINK } from "@/lib/constants/constants";

const Hero = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
  return (
    <section
      className="flex flex-col items-center justify-center gap-2 md:py-8 overflow-visible"
      id="hero"
    >
      <div className="w-full max-w-5xl px-4 sm:px-4 text-center z-10">
        <h1 className={title()}>
          Never miss a{" "}
          <span className={title({ color: "violet" })}>Government Job</span>{" "}
          deadline again.
        </h1>
        {isLoggedIn && (
          <div className="mt-4 flex justify-center">
            <a
              className="
              inline-flex items-center gap-2
              text-xs md:text-sm
              text-green-400
              underline decoration-dotted
              underline-offset-4
              transition-opacity duration-200
              hover:opacity-80
      "
              href={WHATSAPP_LINK}
            >
              <FaWhatsapp className="w-4 h-4" />
              Join WhatsApp Channel
            </a>
          </div>
        )}
      </div>
      {!isLoggedIn && (
        <div>
          <div className="text-sm md:text-base mt-2 text-default-600 text-center">
            Choose your job categories, get alerts and email reminders before
            jobs expire.
          </div>
          <div className="w-full max-w-3xl mx-auto">
            <div
              className="
      mt-4
      flex flex-col sm:flex-row
      gap-4 gap-x-6
      justify-center
      md:bg-white/5
      md:backdrop-blur-md
      md:border md:border-white/10
      md:rounded-3xl
      md:px-6 md:py-4
    "
            >
              <Button
                as={Link}
                className="
        w-full sm:w-auto
        rounded-2xl
        bg-gradient-to-r from-violet-500 to-purple-600
        text-white font-semibold
        shadow-lg shadow-violet-500/20
        transition-all duration-200
        hover:shadow-violet-500/40
        hover:-translate-y-0.5
        px-7 py-3
      "
                href="/login"
                startContent={<HiMiniBellAlert className="w-4 h-4" />}
                variant="solid"
              >
                Sign up to enable alerts
              </Button>

              {/* <a
                className="
        w-full sm:w-auto
        inline-flex items-center justify-center gap-2
        px-7 py-2
        rounded-2xl
        bg-green-600/10
        text-green-500
        text-xs md:text-sm font-medium
        border border-green-500/20
        transition-all duration-200
        hover:bg-green-600/20
        hover:border-green-500/40
        hover:-translate-y-0.5
      "
                href={WHATSAPP_LINK}
              >
                <FaWhatsapp className="w-4 h-4" />
                Join WhatsApp Channel
              </a> */}
            </div>
          </div>
          <p className="text-default-500 text-xs text-center mt-2">
            Free • No spam • Only verified notifications
          </p>
        </div>
      )}
    </section>
  );
};

export default Hero;
