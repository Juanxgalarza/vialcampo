import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { CatalogClient } from "@/components/catalog-client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { emailHref, whatsappHref } from "@/content/business";
import { products } from "@/content/site";

export const metadata: Metadata = {
  title: "Catálogo de repuestos",
  description:
    "Catálogo técnico de sistemas y repuestos. Consultá compatibilidad y disponibilidad antes de cotizar.",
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
  return (
    <>
      <SiteHeader />
      <main className="catalog-page">
        <section className="catalog-hero">
          <div className="page-shell">
            <Link className="back-link" href="/">
              <ArrowLeft aria-hidden="true" size={18} /> Volver al inicio
            </Link>
            <p className="eyebrow eyebrow-light">Repuestos y sistemas</p>
            <h1>Catálogo técnico</h1>
            <p>
              Buscá por nombre, código o aplicación. Verificamos compatibilidad,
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
              <MessageCircle aria-hidden="true" size={20} /> Consultar
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
