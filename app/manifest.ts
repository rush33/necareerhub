import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NE Career Hub",
    short_name: "NE Career Hub",
    description:
      "Find latest govt and PSU jobs across North East India with NE Career Hub. Browse Assam and other NE state job notifications by category, qualification, and deadline.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/logo-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
