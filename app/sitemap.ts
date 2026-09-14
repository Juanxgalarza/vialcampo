import type { MetadataRoute } from "next";
import { business, isPublicationReady } from "@/content/business";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicationReady || !business.siteUrl) return [];

  return [
    {
      url: business.siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${business.siteUrl}/catalogo`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
