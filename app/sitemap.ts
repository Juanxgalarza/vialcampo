import type { MetadataRoute } from "next";
import { business, isIndexableDeployment } from "@/content/business";
import { products, services } from "@/content/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexableDeployment || !business.siteUrl) return [];

  return [
    {
      url: business.siteUrl,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${business.siteUrl}/assets/site/hero/hero-taller-desktop.webp`,
        `${business.siteUrl}/assets/site/services/mecanica-integral.webp`,
        `${business.siteUrl}/assets/site/services/neumaticos.webp`,
      ],
    },
    {
      url: `${business.siteUrl}/catalogo`,
      changeFrequency: "weekly",
      priority: 0.8,
      images: products.map((product) => `${business.siteUrl}${product.image}`),
    },
    ...products.map((product) => ({
      url: `${business.siteUrl}/catalogo/${product.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.72,
      images: [`${business.siteUrl}${product.image}`],
    })),
    ...services.map((service) => ({
      url: `${business.siteUrl}/servicios/${service.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.86,
      images: [`${business.siteUrl}${service.image}`],
    })),
  ];
}
