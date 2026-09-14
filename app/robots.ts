import type { MetadataRoute } from "next";
import { business, isPublicationReady } from "@/content/business";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (!isPublicationReady || !business.siteUrl) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${business.siteUrl}/sitemap.xml`,
    host: business.siteUrl,
  };
}
