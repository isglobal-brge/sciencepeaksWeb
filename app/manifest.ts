import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SciencePeaks | Activity, fatigue and recovery",
    short_name: "SciencePeaks",
    description:
      "Wearable activity, overnight physiology and personal context for fatigue and recovery follow-up.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5fafb",
    theme_color: "#087f8b",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["health", "fitness", "medical", "lifestyle"],
    lang: "en",
    dir: "ltr",
  };
}
