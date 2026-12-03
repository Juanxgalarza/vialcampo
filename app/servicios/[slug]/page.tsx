import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { business, emailHref, whatsappHref } from "@/content/business";
import { services } from "@/content/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) return {};

  const title = `${service.name} en La Plata`;
  const description = `${service.summary} Consultá con VIALCAMPO 44, servicio oficial VIGIA en La Plata.`;
  const url = business.siteUrl ? `${business.siteUrl}/servicios/${service.id}` : undefined;
  const image = business.siteUrl ? `${business.siteUrl}${service.image}` : undefined;

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title: `${title} | VIALCAMPO 44`,
      description,
      type: "website",
      url,
      images: image ? [{ url: image, alt: service.imageAlt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) notFound();

  const serviceWhatsappHref = whatsappHref(service.name) ?? "/#contacto";
  const serviceEmailHref = emailHref(service.name);
  const relatedServices = services.filter((item) => item.id !== service.id);
  const pageUrl = business.siteUrl ? `${business.siteUrl}/servicios/${service.id}` : undefined;
  const jsonLd = pageUrl
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${pageUrl}#service`,
            name: service.name,
            description: service.summary,
            image: `${business.siteUrl}${service.image}`,
            url: pageUrl,
            serviceType: service.tags.join(", "),
            areaServed: [
              { "@type": "City", name: "La Plata" },
              { "@type": "Place", name: "Lisandro Olmos" },
            ],
            provider: { "@id": `${business.siteUrl}/#taller` },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: business.siteUrl },
              { "@type": "ListItem", position: 2, name: "Servicios", item: `${business.siteUrl}/#servicios` },
              { "@type": "ListItem", position: 3, name: service.name, item: pageUrl },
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
      <main className="product-page service-page">
        <section className="product-detail page-shell">
          <div className="product-detail-media service-detail-media">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 92vw, 46vw"
            />
          </div>
          <div className="product-detail-copy">
            <Link className="back-link" href="/#servicios">
              <ArrowLeft aria-hidden="true" size={18} /> Volver a servicios
            </Link>
            <p className="eyebrow">{service.tags.join(" · ")}</p>
            <h1>{service.name}</h1>
            <p className="product-detail-lede">{service.summary}</p>
            <ul className="service-detail-list">
              {service.details.map((detail) => (
                <li key={detail}><CheckCircle2 aria-hidden="true" /> {detail}</li>
              ))}
            </ul>
            <div className="product-detail-actions">
              <a className="button button-primary" href={serviceWhatsappHref} target="_blank" rel="noreferrer">
                <WhatsappIcon width={20} height={20} /> Consultar por WhatsApp
              </a>
              {serviceEmailHref && (
                <a className="button button-outline" href={serviceEmailHref}>
                  <Mail aria-hidden="true" size={20} /> Consultar por email
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="product-seo-copy">
          <div className="page-shell product-seo-grid">
            <div>
              <p className="eyebrow eyebrow-light">Atención técnica en La Plata</p>
              <h2>Primero se identifica. Después se interviene.</h2>
            </div>
            <div>
              <p>
                En VIALCAMPO 44 trabajamos sobre camiones, maquinaria, flotas y vehículos
                de trabajo. Cada consulta comienza con los datos de la unidad y el síntoma
                o necesidad concreta para definir el alcance correcto del servicio.
              </p>
              <p>
                Podés encontrarnos en {business.addressDisplay}. Atendemos {business.openingHours}
              </p>
            </div>
          </div>
        </section>

        <section className="section page-shell related-products">
          <p className="eyebrow">Otros servicios</p>
          <h2>Una mirada completa sobre la unidad.</h2>
          <div className="related-product-grid">
            {relatedServices.map((related) => (
              <Link href={`/servicios/${related.id}`} key={related.id}>
                <span>{related.tags.join(" · ")}</span>
                <strong>{related.name}</strong>
                <small>Ver información técnica</small>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
