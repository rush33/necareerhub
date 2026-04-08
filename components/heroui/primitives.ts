import { tv } from "tailwind-variants";

export const title = tv({
  base: "tracking-tight inline font-semibold px-2",
  variants: {
    color: {
      violet: "from-[#FF1CF7] to-[#b249f8]",
      yellow: "from-[#FF705B] to-[#FFB457]",
      blue: "from-[#5EA2EF] to-[#0072F5]",
      cyan: "from-[#00b7fa] to-[#01cfea]",
      green: "from-[#6FEE8D] to-[#17c964]",
      pink: "from-[#FF72E1] to-[#F54C7A]",
      foreground: "dark:from-[#FFFFFF] dark:to-[#4B4B4B]",
    },
    size: {
      sm: "text-xl sm:text-2xl lg:text-4xl",
      md: "text-3xl sm:text-3xl lg:text-5xl",
      lg: "text-3xl sm:text-4xl lg:text-6xl",
    },
    fullWidth: {
      true: "w-full block",
    },
  },
  defaultVariants: {
    size: "md",
  },
  compoundVariants: [
    {
      color: [
        "violet",
        "yellow",
        "blue",
        "cyan",
        "green",
        "pink",
        "foreground",
      ],
      class: "bg-clip-text text-transparent bg-gradient-to-b",
    },
  ],
});

export const subtitle = tv({
  base: "w-full md:w-1/2 my-2 text-base sm:text-md lg:text-lg text-default-600 block max-w-full",
  variants: {
    fullWidth: {
      true: "!w-full",
    },
  },
  defaultVariants: {
    fullWidth: true,
  },
});

export const explainerGrid = tv({
  base: "grid gap-6 mt-10",
  variants: {
    columns: {
      one: "grid-cols-1",
      three: "grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8",
    },
  },
  defaultVariants: {
    columns: "three",
  },
});

export const explainerItem = tv({
  base: "flex items-start gap-3",
});

export const explainerIndex = tv({
  base: `
    flex items-center justify-center
    w-8 h-8 rounded-full
    border border-default-300
    text-sm font-semibold
    text-default-600
    shrink-0
  `,
});

export const explainerTitle = tv({
  base: "font-semibold text-base text-foreground",
});

export const explainerDescription = tv({
  base: "text-sm text-default-600 leading-relaxed",
});

export const jobPoints = tv({
  base: "my-3 text-lg font-semibold lg:mt-4",
});

export const jobCard = tv({
  base: "flex flex-col border border-default-200 rounded-xl my-2 p-4 sm:p-5 pb-1 bg-content1/60 hover:bg-content2 transition-colors",
  variants: {
    layout: {
      row: "md:flex-row md:items-center md:justify-between",
      column: "flex-col",
    },
    isBlurred: {
      true: "backdrop-blur-md",
    },
  },
  defaultVariants: {
    layout: "row",
  },
});

export const jobAvatar = tv({
  base: "shrink-0",
  variants: {
    size: {
      sm: "w-12 h-12",
      md: "w-14 h-14",
      lg: "w-16 h-16",
      xl: "w-14 h-14 sm:w-20 sm:h-20",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
