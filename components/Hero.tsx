import { Link } from "@heroui/link";
import { button as buttonStyles } from "@heroui/theme";
import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";
import { Button } from "@heroui/button";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Input } from "@heroui/input";

const Hero = () => {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center gap-4 py-4 md:py-10 overflow-visible"
    >
      {/* Background Ambient Light (Top) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full 
          bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_70%)] blur-xl"
        />
      </div>

      <div className="w-full max-w-5xl px-4 sm:px-6 text-center z-10">
        <span className={title()}>Your dream&nbsp;</span>
        <span className={title({ color: "violet" })}>Government Job&nbsp;</span>
        <span className={title()}>starts here</span>
        <div className={subtitle({ class: "mt-4" })}>
          Direct advertisements, accurate details and easy applications for all
          8 states.
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-3xl mt-8">
        <div
          className="
            absolute -inset-0.5 rounded-2xl blur-xl opacity-75
            bg-gradient-to-r 
            from-blue-400/40 via-violet-500/40 to-blue-400/40
            dark:from-blue-600/60 dark:via-violet-600/60 dark:to-blue-600/60
            transition-all duration-500
          "
        />
        <div
          className="
            absolute -inset-0.5 rounded-[30px] blur-xl opacity-30
            bg-gradient-to-r 
            from-blue-600 via-purple-600 to-blue-600
            animate-pulse
            "
        />

        <div
          className="
            relative flex items-center gap-2 rounded-2xl p-2
            bg-white dark:bg-neutral-900/90
            border border-white/20 dark:border-white/10
           backdrop-blur-md
          "
        >
          <Input
            aria-label="Search jobs"
            placeholder="Search for jobs (e.g. RRB NTPC, Assam Police)..."
            startContent={
              <MagnifyingGlassIcon className="h-6 w-6 text-gray-400 dark:text-gray-500" />
            }
            type="search"
            classNames={{
              base: "flex-1 h-full",
              mainWrapper: "h-full",
              inputWrapper: [
                "h-full",
                "bg-transparent",
                "dark:bg-transparent",
                "border-none",
                "shadow-none",
                "px-2",
                "data-[hover=true]:bg-transparent",
                "data-[focus=true]:bg-transparent",
              ].join(" "),
              input:
                "text-base md:text-lg text-gray-900 dark:text-white placeholder:text-gray-400",
            }}
          />

          <Button
            color="primary"
            size="lg"
            className="rounded-xl px-8 font-semibold shadow-lg shadow-blue-500/20"
          >
            Find Jobs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
