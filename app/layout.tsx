import type { Metadata } from "next";
import { business, isPublicationReady } from "@/content/business";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/source-sans-3/700.css";
import "./globals.css";

export function generateMetadata(): Metadata {
  return {
    metadataBase: business.siteUrl ? new URL(business.siteUrl) : undefined,
    title: {
      default: "VIALCAMPO 44 | Servicio Oficial VIGIA",
      template: "%s | VIALCAMPO 44",
    },
    description:
      "Mecánica, soluciones VIGIA y repuestos para camiones, maquinaria y vehículos de trabajo.",
    robots: {
      index: isPublicationReady,
      follow: isPublicationReady,
    },
    openGraph: {
      title: "VIALCAMPO 44 | Servicio Oficial VIGIA",
      description:
        "Mecánica, soluciones VIGIA y repuestos para vehículos de trabajo.",
      type: "website",
      url: business.siteUrl ?? undefined,
      images: business.siteUrl
        ? [{ url: "/assets/site/hero/hero-taller-desktop.webp", alt: "VIALCAMPO 44" }]
        : undefined,
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
