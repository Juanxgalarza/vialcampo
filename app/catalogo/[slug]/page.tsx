import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { business, emailHref, whatsappHref } from "@/content/business";
import { products } from "@/content/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};

  const title = product.seo?.title ?? `${product.name} ${product.brand} en La Plata`;
  const description = product.seo?.description
    ?? `${product.summary} Consultá compatibilidad y disponibilidad en VIALCAMPO 44, servicio técnico en La Plata.`;
  const url = business.siteUrl ? `${business.siteUrl}/catalogo/${product.slug}` : undefined;
  const image = business.siteUrl ? `${business.siteUrl}${product.image}` : undefined;

  return {
    title,
    description,
    keywords: product.seo?.keywords,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title: `${title} | VIALCAMPO 44`,
      description,
      type: "website",
      url,
      images: image ? [{ url: image, alt: product.imageAlt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const topic = `${product.name} (${product.sku})`;
  const productWhatsappHref = whatsappHref(topic) ?? "/#contacto";
  const productEmailHref = emailHref(topic);
  const relatedProducts = products
    .filter((item) => item.id !== product.id && (item.category === product.category || item.brand === product.brand))
    .slice(0, 3);
  const pageUrl = business.siteUrl ? `${business.siteUrl}/catalogo/${product.slug}` : undefined;
  const jsonLd = pageUrl
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            "@id": `${pageUrl}#product`,
            name: product.name,
            sku: product.sku,
            model: product.sku,
            brand: { "@type": "Brand", name: product.brand },
            category: product.categoryLabel,
            description: product.summary,
            image: `${business.siteUrl}${product.image}`,
            url: pageUrl,
            additionalProperty: product.specifications?.map((specification) => ({
              "@type": "PropertyValue",
              name: specification.label,
              value: specification.value,
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: business.siteUrl },
              { "@type": "ListItem", position: 2, name: "Catálogo", item: `${business.siteUrl}/catalogo` },
              { "@type": "ListItem", position: 3, name: product.name, item: pageUrl },
            ],
          },
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <SiteHeader />
      <main className="product-page">
        <section className="product-detail page-shell">
          <div className={`product-detail-media${product.imageFit === "cover" ? " product-detail-media-cover" : ""}`}>
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 92vw, 46vw"
            />
          </div>
          <div className="product-detail-copy">
            <Link className="back-link" href="/catalogo">
              <ArrowLeft aria-hidden="true" size={18} /> Volver al catálogo
            </Link>
            <p className="eyebrow">{product.brand} · {product.sku}</p>
            <h1>{product.name}</h1>
            <p className="product-detail-lede">{product.summary}</p>
            <dl className="product-detail-data">
              <div><dt>Categoría</dt><dd>{product.categoryLabel}</dd></div>
              <div><dt>Aplicación</dt><dd>{product.applicationLabel}</dd></div>
              <div><dt>Disponibilidad</dt><dd>A confirmar</dd></div>
            </dl>
            <div className="product-detail-assurance">
              <ShieldCheck aria-hidden="true" />
              <p><strong>Compatibilidad verificada</strong> Revisamos la aplicación real de la unidad antes de cotizar.</p>
            </div>
            <div className="product-detail-actions">
              <a className="button button-primary" href={productWhatsappHref} target="_blank" rel="noreferrer">
                <WhatsappIcon width={20} height={20} /> Consultar por WhatsApp
              </a>
              {productEmailHref && (
                <a className="button button-outline" href={productEmailHref}>
                  <Mail aria-hidden="true" size={20} /> Consultar por email
                </a>
              )}
            </div>
          </div>
        </section>

        {product.features?.length && product.specifications?.length ? (
          <section className="product-technical page-shell" aria-labelledby="product-technical-title">
            <div className="product-technical-heading">
              <p className="eyebrow">Ficha técnica {product.brand}</p>
              <h2 id="product-technical-title">Datos para evaluar la aplicación.</h2>
              <p>
                La versión, la alimentación y el montaje se confirman sobre la unidad antes de cotizar.
              </p>
            </div>
            <div className="product-technical-layout">
              <div className="product-feature-panel">
                <h3>Tecnología y uso</h3>
                <ul>
                  {product.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="product-spec-panel">
                <h3>Especificaciones</h3>
                <dl>
                  {product.specifications.map((specification) => (
                    <div key={specification.label}>
                      <dt>{specification.label}</dt>
                      <dd>{specification.value}</dd>
                    </div>
                  ))}
                </dl>
                <p>Valores informados por el fabricante; pueden variar según versión e instalación.</p>
              </div>
            </div>
          </section>
        ) : null}

        <section className="product-seo-copy">
          <div className="page-shell product-seo-grid">
            <div>
              <p className="eyebrow eyebrow-light">Asesoramiento técnico en La Plata</p>
              <h2>{product.seo?.heading ?? "La pieza correcta para la aplicación correcta."}</h2>
            </div>
            <div>
              {(product.seo?.paragraphs ?? [
                "En VIALCAMPO 44 trabajamos con sistemas y repuestos para camiones, maquinaria, flotas y vehículos de trabajo. Para confirmar este producto solicitamos marca, modelo, año y, cuando corresponde, una foto de la unidad o del componente instalado.",
              ]).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p>
                El taller está ubicado en {business.addressDisplay}, con atención de
                {` ${business.openingHours}`}
              </p>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="section page-shell related-products">
            <p className="eyebrow">También puede interesarte</p>
            <h2>Productos relacionados</h2>
            <div className="related-product-grid">
              {relatedProducts.map((related) => (
                <Link href={`/catalogo/${related.slug}`} key={related.id}>
                  <span>{related.brand} · {related.sku}</span>
                  <strong>{related.name}</strong>
                  <small>{related.categoryLabel}</small>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
