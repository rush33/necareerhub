import Image from "next/image";

const MarketingSection = () => {
  return (
    <section className="px-2 space-y-4 md:space-y-6">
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
      <div className="pt-16 text-center md:pt-0">
        {/* Heading */}
        <h1 className="text-2xl font-bold leading-snug md:text-4xl md:leading-tight">
          Never miss a{" "}
          <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            government job
          </span>
        </h1>

        <div className="flex flex-col">
          {/* Subheading */}
          <p className="mt-4 text-sm text-white/70  md:text-base md:text-left">
            Create an account to get:
          </p>

          {/* Features List - centered on mobile */}
          <div className="mt-4 inline-block space-y-2 text-left text-sm  md:space-y-3 md:text-base">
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
                <span className="font-semibold text-white">Save Jobs 📌</span>{" "}
                and get{" "}
                <span className="font-semibold text-white">reminders 🗓️</span>{" "}
                before last dates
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
      </div>
    </section>
  );
};

export default MarketingSection;
