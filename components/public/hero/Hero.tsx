import { title } from "@/components/heroui/primitives";

import HeroAuthClient from "./HeroAuthClient";

const Hero = () => {
  return (
    <section
      className="flex flex-col items-center justify-center gap-2 md:py-8 overflow-visible"
      id="hero"
    >
      <div className="w-full max-w-5xl px-4 sm:px-4 text-center z-10">
        <h1 className={title()}>
          Never miss a{" "}
          <span className="text-fuchsia-500 dark:text-fuchsia-400 tracking-tight inline font-semibold text-3xl sm:text-3xl lg:text-5xl">
            Government Job
          </span>{" "}
          deadline again.
        </h1>

        <HeroAuthClient />
      </div>
    </section>
  );
};

export default Hero;
