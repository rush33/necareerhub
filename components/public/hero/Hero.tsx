import { Button } from "@heroui/button";

import { title } from "@/components/heroui/primitives";

const Hero = () => {
  return (
    <section
      className="flex flex-col items-center justify-center gap-2 md:py-8 overflow-visible"
      id="hero"
    >
      <div className="w-full max-w-5xl sm:px-2 text-center z-10">
        <div className="guest-only px-4">
          <h1 className={title()}>
            Get jobs that{" "}
            <span className="text-fuchsia-500 dark:text-fuchsia-400 tracking-tight inline font-semibold text-3xl sm:text-3xl lg:text-5xl">
              match
            </span>{" "}
            your qualifications.
          </h1>
          <p className="text-sm md:text-base mt-5 text-default-500 text-center leading-relaxed">
            <span className="dark:text-fuchsia-400 text-fuchsia-600 underline underline-offset-4 decoration-dotted decoration-fuchsia-400/50">
              Stop
            </span>{" "}
            checking eligibility for every vacancy.{" "}
            <span className="dark:text-fuchsia-400 text-fuchsia-600 underline underline-offset-4 decoration-dotted decoration-fuchsia-400/50">
              We
            </span>{" "}
            do it for you.
          </p>
          <div className="w-full max-w-3xl mx-auto mt-6">
            <Button
              as="a"
              className="
    w-full sm:w-auto
    rounded-2xl
    font-semibold
    md:text-sm
    md:px-10 md:py-4 md:min-w-72
    shadow-lg shadow-[#9d31bd]/20 dark:shadow-[#e79cff]/20
    hover:shadow-[#9d31bd]/40 dark:hover:shadow-[#e79cff]/35
    hover:-translate-y-0.5
    transition-all duration-200
    px-7 py-3
  "
              color="primary"
              href="/login"
              variant="solid"
            >
              Build My Profile →
            </Button>
          </div>
          <p className="text-default-400 text-xs text-center mt-3">
            Free • Trusted by 8,000+ Job Aspirants
          </p>
        </div>

        <div className="auth-only">
          {/* <AdminDashboardBanner /> */}
          <h2 className="text-xl md:text-3xl font-bold text-foreground text-left md:text-center">
            Explore All Jobs 🔎
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Hero;
