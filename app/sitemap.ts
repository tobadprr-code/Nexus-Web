import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    // Cuando existan páginas propias (blog, casos de estudio, /nexus-gym, etc.)
    // cada una va acá como su propia entrada.
  ];
}
