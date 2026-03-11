const MarketingSection = () => {
  return (
    <section className="px-2">
      {/* Kicker */}
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
        <span className="text-xs font-medium text-violet-400 dark:text-violet-300 tracking-wide">
          Northeast India&apos;s job platform
        </span>
      </div>

      {/* Headline */}
      <h1 className="text-3xl font-bold leading-[1.15] tracking-tight md:text-5xl md:leading-[1.1]">
        Never miss your{" "}
        <span className="relative inline-block">
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
            next opportunity
          </span>
        </span>
      </h1>

      {/* Sub
      <p className="mt-4 text-sm leading-relaxed text-white/50 md:text-base md:max-w-sm">
        Government jobs across Assam, Meghalaya, Manipur and beyond — filtered
        for you, delivered the moment they&apos;re live.
      </p> */}

      {/* Feature pills */}
      <div className="mt-4 flex flex-wrap gap-2 text-default-600">
        {[
          { icon: "🔔", text: "Instant job alerts" },
          { icon: "📌", text: "Save & track jobs" },
          { icon: "🗓️", text: "Last date reminders" },
          { icon: "🚫", text: "Zero ads" },
        ].map(({ icon, text }) => (
          <div
            key={text}
            className="flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 backdrop-blur-sm"
          >
            <span className="text-sm">{icon}</span>
            <span className="text-xs font-medium">{text}</span>
          </div>
        ))}
      </div>

      {/* Social proof */}
      <div className="hidden sm:flex mt-8 items-center gap-3">
        <div className="flex -space-x-2">
          {["A", "R", "M", "S"].map((l) => (
            <div
              key={l}
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white/20 dark:border-black  bg-gradient-to-br from-violet-500 to-blue-500 text-[10px] font-bold "
            >
              {l}
            </div>
          ))}
        </div>
        <p className="text-xs text-default-400">
          <span className="font-semibold text-default-600">
            100+ job seekers
          </span>{" "}
          already signed up
        </p>
      </div>
    </section>
  );
};

export default MarketingSection;
