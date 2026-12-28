import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return {
    name: "My Study Agent — Sem 4 PWA",
    short_name: "Study Agent",
    description:
      "Offline-first personal study companion for BTech CSE (AIML) Sem 4.",
    start_url: `${basePath}/workspace/`,
    display: "standalone",
    background_color: "#09090B",
    theme_color: "#6366F1",
    icons: [
      {
        src: `${basePath}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
