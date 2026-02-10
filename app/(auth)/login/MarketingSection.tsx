import Image from "next/image";

const MarketingSection = () => {
  return (
    <section className="space-y-4 md:space-y-6">
      {/* Logo - centered on mobile, left on desktop */}
      <div className="flex items-center justify-center gap-2 md:justify-start">
        <Image
          alt="NE Career Hub logo"
          className="h-9 w-9 md:h-12 md:w-12"
          height={48}
          src="/logo-dark.png"
          width={48}
        />
        <p className="text-base font-bold md:text-lg">NE Career Hub</p>
      </div>

      {/* Content - centered on mobile, left-aligned on desktop */}
      <div className="pt-12 text-center md:pt-0 md:text-left">
        {/* Heading */}
        <h1 className="text-2xl font-bold leading-snug md:text-4xl md:leading-tight">
          Never miss a{" "}
          <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            government job
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-4 text-sm text-white/70 md:mt-6 md:text-base">
          Create an account to get:
        </p>

        {/* Features List - centered on mobile */}
        <div className="mt-4 inline-block space-y-2 text-left text-sm md:mt-6 md:space-y-3 md:text-base">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-violet-400">✔</span>
            <p className="text-white/70">
              <span className="font-semibold text-white">Job alerts 🔔</span>{" "}
              for your career sectors
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-violet-400">✔</span>
            <p className="text-white/70">
              <span className="font-semibold text-white">Reminders 🗓️</span>{" "}
              before last dates for saved jobs
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-violet-400">✔</span>
            <p className="text-white/70">
              Only relevant updates —{" "}
              <span className="font-semibold text-white">no spam</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingSection;
