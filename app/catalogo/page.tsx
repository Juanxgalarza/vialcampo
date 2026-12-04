import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CatalogClient } from "@/components/catalog-client";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { business, emailHref, whatsappHref } from "@/content/business";
import { products } from "@/content/site";

export const metadata: Metadata = {
  title: "Repuestos VIGIA, aires VIESA y sistemas para vehículos",
  description:
    "Catálogo de repuestos VIGIA, aires acondicionados VIESA R26 y XT6, protección de motor y sistemas para vehículos de trabajo en La Plata.",
  keywords: [
    "repuestos VIGIA La Plata",
    "aire acondicionado VIESA",
    "VIESA R26",
    "VIESA XT6",
    "equipamiento para camiones",
    "climatización maquinaria agrícola",
  ],
  alternates: business.siteUrl
    ? { canonical: `${business.siteUrl}/catalogo` }
    : undefined,
  openGraph: {
    title: "Repuestos VIGIA y aires VIESA | VIALCAMPO 44",
    description:
      "Consultá repuestos, aires acondicionados y sistemas para camiones, maquinaria y vehículos de trabajo en La Plata.",
    type: "website",
    url: business.siteUrl ? `${business.siteUrl}/catalogo` : undefined,
    images: business.siteUrl
      ? [{ url: `${business.siteUrl}/assets/site/catalog/panel-nm344.webp`, alt: "Repuestos VIGIA en VIALCAMPO 44" }]
      : undefined,
  },
};

type CatalogPageProps = {
  searchParams: Promise<{ q?: string; category?: string; application?: string }>;
};

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const catalogWhatsappHref = whatsappHref() ?? "/#contacto";
  const productContacts = Object.fromEntries(
    products.map((product) => {
      const topic = `${product.name} (${product.sku})`;
      return [product.id, {
        whatsappHref: whatsappHref(topic),
        emailHref: emailHref(topic),
      }];
    }),
  );
  const catalogJsonLd = business.siteUrl
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Catálogo técnico de VIALCAMPO 44",
        url: `${business.siteUrl}/catalogo`,
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${business.siteUrl}/catalogo/${product.slug}`,
          item: {
            "@type": "Product",
            name: product.name,
            sku: product.sku,
            brand: { "@type": "Brand", name: product.brand },
            image: `${business.siteUrl}${product.image}`,
            description: product.summary,
          },
        })),
      }
    : null;
  return (
    <>
      {catalogJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(catalogJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <SiteHeader />
      <main className="catalog-page">
        <section className="catalog-hero">
          <div className="page-shell">
            <Link className="back-link" href="/">
              <ArrowLeft aria-hidden="true" size={18} /> Volver al inicio
            </Link>
            <p className="eyebrow eyebrow-light">Repuestos, equipos y sistemas</p>
            <h1>Catálogo técnico</h1>
            <p>
              Buscá por nombre, modelo o aplicación. Verificamos compatibilidad,
              disponibilidad y condición antes de cotizar.
            </p>
          </div>
        </section>
        <section className="section page-shell">
          <CatalogClient
            productContacts={productContacts}
            initial={{
              q: params.q ?? "",
              category: params.category ?? "",
              application: params.application ?? "",
            }}
          />
        </section>
        <section className="catalog-contact" id="catalog-contact">
          <div className="page-shell">
            <div>
              <p className="eyebrow eyebrow-light">¿No aparece la pieza?</p>
              <h2>Una foto y el código pueden ser suficientes.</h2>
            </div>
            <Link className="button button-light" href={catalogWhatsappHref} target="_blank" rel="noreferrer">
              <WhatsappIcon width={20} height={20} /> Consultar
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
