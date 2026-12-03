import type { Metadata } from "next";
import { business, isIndexableDeployment } from "@/content/business";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/source-sans-3/700.css";
import "./globals.css";

export function generateMetadata(): Metadata {
  const description =
    "Servicio oficial VIGIA, mecánica y repuestos para camiones, maquinaria y vehículos de trabajo en La Plata.";
  const socialImage = business.siteUrl
    ? `${business.siteUrl}/assets/site/hero/hero-taller-desktop.webp`
    : undefined;

  return {
    metadataBase: business.siteUrl ? new URL(business.siteUrl) : undefined,
    title: {
      default: "VIALCAMPO 44 | Servicio Oficial VIGIA",
      template: "%s | VIALCAMPO 44",
    },
    description,
    applicationName: "VIALCAMPO 44",
    category: "Automotive",
    alternates: business.siteUrl ? { canonical: business.siteUrl } : undefined,
    robots: {
      index: isIndexableDeployment,
      follow: isIndexableDeployment,
      googleBot: {
        index: isIndexableDeployment,
        follow: isIndexableDeployment,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: "/assets/brand/vialcampo44/vialcampo44-compact-color.png",
      apple: "/assets/brand/vialcampo44/vialcampo44-compact-color.png",
    },
    verification: business.googleSiteVerification
      ? { google: business.googleSiteVerification }
      : undefined,
    openGraph: {
      title: "VIALCAMPO 44 | Servicio Oficial VIGIA",
      description,
      type: "website",
      locale: "es_AR",
      siteName: "VIALCAMPO 44",
      url: business.siteUrl ?? undefined,
      images: socialImage
        ? [{ url: socialImage, width: 1600, height: 900, alt: "Taller VIALCAMPO 44 en La Plata" }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: "VIALCAMPO 44 | Servicio Oficial VIGIA",
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
