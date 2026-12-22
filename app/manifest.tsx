import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VentaNodes — The Cozy Hosting Solution",
    short_name: "VentaNodes",
    description:
      "Low-latency game hosting for Minecraft, Rust, GTA5, Palworld, Discord bots, and more.",
    start_url: "/",
    display: "standalone",
    background_color: "#0F0D1A",
    theme_color: "#A78BFA",
    icons: [
      { src: "/favicon.ico", sizes: "any" },
      {
        src: "/images/logo-mark.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}