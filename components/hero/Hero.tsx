import { Link } from "@heroui/link";
import { button as buttonStyles } from "@heroui/theme";
import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/heroui/primitives";
import { GithubIcon } from "@/components/heroui/icons";
import { Button } from "@heroui/button";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Input } from "@heroui/input";

const Hero = () => {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center gap-2 py-4 md:py-8 overflow-visible"
    >
      <div className="w-full max-w-5xl px-4 sm:px-4 text-center z-10">
        <h1 className={title()}>
          Your dream{" "}
          <span className={title({ color: "violet" })}>Government Job</span>{" "}
          starts here
        </h1>

        <div className={subtitle({ class: "mt-4" })}>
          Direct advertisements, accurate details and easy applications for all
          8 states.
        </div>
      </div>
    </section>
  );
};

export default Hero;
