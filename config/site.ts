export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "NE Career Hub",
  description:
    "Find verified government and Publis Sector jobs across North East India with NE Career Hub. Browse Assam and other NE state job notifications by category, qualification, and deadline.",
  navItems: [
    {
      label: "All Jobs",
      href: "/",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "About",
      href: "/about",
    },
  ],
  navMenuItems: [
    {
      label: "All Jobs",
      href: "/",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Profile",
      href: "/profile",
    },
    {
      label: "Logout",
      href: "/logout",
    },
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
