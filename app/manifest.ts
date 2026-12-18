import { BASE } from "@/lib/base";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Krasis One",
    short_name: "Krasis One",
    description: "Your whole growth team, in one chat.",
    start_url: "/app/home",
    scope: "/",
    display: "standalone",
    background_color: "#05060A",
    theme_color: "#05060A",
    orientation: "portrait",
    icons: [
      { src: `${BASE}/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${BASE}/icon-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${BASE}/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
