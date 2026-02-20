const MarketingSection = () => {
  return (
    <section className="space-y-4 md:space-y-6 text-black dark:text-white">
      <div className="pt-16 md:pt-0">
        <h1 className="text-2xl font-bold leading-snug md:text-4xl md:leading-tight">
          Never miss a{" "}
          <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            government job
          </span>
        </h1>
        <div className="flex flex-col">
          <p className="mt-4 text-sm md:text-base">Create an account to get:</p>
          <div className="mt-4 inline-block space-y-2 text-sm md:space-y-3 md:text-base">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-violet-400">✔</span>
              <span>
                <span className="font-semibold">Job alerts 🔔</span> for your
                career sectors
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-violet-400">✔</span>
              <span>
                <span className="font-semibold">Save Jobs 📌</span> and get{" "}
                <span className="font-semibold">reminders 🗓️</span> before last
                dates
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-violet-400">✔</span>
              <span className="font-semibold">no spam, no popup ads</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingSection;
