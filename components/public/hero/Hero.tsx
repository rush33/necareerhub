import { title } from "@/components/heroui/primitives";

const Hero = () => {
  return (
    <section
      className="flex flex-col items-center justify-center gap-2 py-4 md:py-8 overflow-visible"
      id="hero"
    >
      <div className="w-full max-w-5xl px-4 sm:px-4 text-center z-10">
        <h1 className={title()}>
          Your dream{" "}
          <span className={title({ color: "violet" })}>Government Job</span>{" "}
          starts here
        </h1>

        <div className="text-sm md:text-base mt-4 text-default-600">
          Direct advertisements, accurate details and easy applications for all
          8 states.
        </div>
      </div>
    </section>
  );
};

export default Hero;
