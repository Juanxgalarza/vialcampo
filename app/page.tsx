import {
  ArrowRight,
  BadgeCheck,
  CircleGauge,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Route,
  Settings2,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ContactToast } from "@/components/contact-toast";
import { ServiceCards } from "@/components/service-cards";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  business,
  emailHref,
  hasVerifiedContact,
  hasVerifiedLocation,
  isPublicationReady,
  whatsappHref,
} from "@/content/business";
import { products, services } from "@/content/site";

export const dynamic = "force-dynamic";

const featuredProducts = products.filter((product) => product.featured).slice(0, 4);

export default function HomePage() {
  const heroContactHref = whatsappHref() ?? "#contacto";
  const toastWhatsappHref = whatsappHref();
  const toastEmailHref = emailHref();
  const contactWhatsappHref = whatsappHref();
  const contactEmailHref = emailHref();
  const vigiaWhatsappHref = whatsappHref() ?? "#contacto";
  const serviceCards = services.map((service) => ({
    ...service,
    whatsappHref: whatsappHref(service.name),
    emailHref: emailHref(service.name),
  }));
  const structuredData = isPublicationReady
    ? {
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        name: business.displayName,
        url: business.siteUrl,
        telephone: business.whatsappE164 ? `+${business.whatsappE164}` : undefined,
        email: business.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address,
          addressLocality: business.locality,
          addressCountry: "AR",
        },
        image: `${business.siteUrl}/assets/site/hero/hero-taller-desktop.webp`,
        hasMap: business.mapsUrl,
      }
    : null;
  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <SiteHeader />
      <ContactToast emailHref={toastEmailHref} whatsappHref={toastWhatsappHref} />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">
              <BadgeCheck aria-hidden="true" size={18} /> Servicio oficial VIGIA
            </p>
            <h1 id="hero-title">Mecánica para seguir trabajando.</h1>
            <p className="hero-lede">
              Diagnóstico, sistemas VIGIA y repuestos para camiones, maquinaria y
              vehículos de trabajo.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href={heroContactHref}>
                <MessageCircle aria-hidden="true" size={20} /> Consultar
              </Link>
              <Link className="button button-ghost" href="#servicios">
                Ver servicios <ArrowRight aria-hidden="true" size={19} />
              </Link>
            </div>
            <p className="hero-note">Atención técnica con compatibilidad verificada antes de cotizar.</p>
          </div>
          <div className="hero-visual">
            <picture>
              <source
                media="(max-width: 700px)"
                srcSet="/assets/site/hero/hero-taller-mobile.webp"
              />
              <Image
                src="/assets/site/hero/hero-taller-desktop.webp"
                alt="Camión cisterna de transporte pesado dentro de un taller"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 58vw"
              />
            </picture>
            <span className="hero-44" aria-hidden="true">44</span>
            <div className="hero-caption">
              <span>Aplicaciones</span>
              <strong>Transporte · Agro · Maquinaria</strong>
            </div>
          </div>
        </section>

        <section className="quick-facts" aria-label="Información principal">
          <div>
            <ShieldCheck aria-hidden="true" />
            <span><strong>Respaldo técnico</strong> Sistemas VIGIA</span>
          </div>
          <div>
            <Truck aria-hidden="true" />
            <span><strong>Enfoque de trabajo</strong> Flotas y equipos</span>
          </div>
          <div>
            <Settings2 aria-hidden="true" />
            <span><strong>Repuestos</strong> Consulta por compatibilidad</span>
          </div>
        </section>

        <section className="section services-section page-shell" id="servicios">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Taller y tecnología</p>
              <h2>Una mirada completa sobre la unidad.</h2>
            </div>
            <p>
              Reunimos diagnóstico mecánico y sistemas específicos para acompañar la
              continuidad operativa de cada vehículo.
            </p>
          </div>
          <ServiceCards services={serviceCards} />
        </section>

        <section className="vigia-section" id="vigia">
          <div className="vigia-inner page-shell">
            <div className="vigia-visual">
              <Image
                src="/assets/site/vigia/sistema-instalado.webp"
                alt="Paneles VIGIA y VITRAN instalados en el tablero de un vehículo"
                fill
                sizes="(max-width: 900px) 94vw, 48vw"
              />
              <div className="vigia-logo">
                <Image src="/assets/site/brand/vigia-logo.webp" alt="VIGIA" fill sizes="180px" />
              </div>
            </div>
            <div className="vigia-copy">
              <p className="eyebrow eyebrow-light">Especialidad técnica</p>
              <h2>La presión correcta no debería depender de una parada.</h2>
              <p>
                Los sistemas VIGIA ayudan a controlar variables críticas de la unidad.
                En VIALCAMPO 44 verificamos la aplicación antes de definir equipo,
                instalación o repuesto.
              </p>
              <ul className="check-list">
                <li><CircleGauge aria-hidden="true" /> Calibración de neumáticos</li>
                <li><ShieldCheck aria-hidden="true" /> Protección de motor</li>
                <li><Wrench aria-hidden="true" /> Revisión y servicio del sistema</li>
              </ul>
              <div className="vigia-actions">
                <Link className="button button-light" href={vigiaWhatsappHref} target="_blank" rel="noreferrer">Consultar por VIGIA</Link>
                <Link className="text-link-light" href="/catalogo?category=calibracion">
                  Ver repuestos <ArrowRight aria-hidden="true" size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section catalog-preview page-shell" id="repuestos">
          <div className="section-heading catalog-heading">
            <div>
              <p className="eyebrow">Catálogo técnico</p>
              <h2>Encontrá la pieza. Nosotros verificamos la aplicación.</h2>
            </div>
            <Link className="button button-outline" href="/catalogo">
              Ver catálogo completo <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <p className="catalog-principle">
            Sin precios genéricos: confirmamos compatibilidad, disponibilidad y condición antes de cotizar.
          </p>
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                contactHref={whatsappHref() ?? "#contacto"}
              />
            ))}
          </div>
        </section>

        <section className="process-section">
          <div className="page-shell">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">Cómo consultamos</p>
                <h2>Tres datos evitan una pieza incorrecta.</h2>
              </div>
              <p>Una consulta breve y técnica para llegar a una respuesta útil.</p>
            </div>
            <ol className="process-list">
              <li><span>01</span><strong>Identificá la necesidad</strong><p>Contanos el síntoma o elegí el repuesto.</p></li>
              <li><span>02</span><strong>Pasá los datos de la unidad</strong><p>Marca, modelo, año y una foto cuando ayude.</p></li>
              <li><span>03</span><strong>Verificamos antes de cotizar</strong><p>Confirmamos aplicación y disponibilidad.</p></li>
            </ol>
          </div>
        </section>

        <section className="section about-section page-shell" id="nosotros">
          <div className="about-mark" aria-hidden="true" />
          <div className="about-content">
            <p className="eyebrow">VIALCAMPO 44</p>
            <h2>Trabajo técnico con lenguaje claro.</h2>
            <p>
              El proyecto reúne mecánica, soluciones para vehículos de trabajo y una
              selección técnica de productos VIGIA y marcas relacionadas. Cada consulta
              comienza por la aplicación real de la unidad: primero se identifica, luego
              se interviene o se cotiza.
            </p>
            <div className="about-points">
              <span><BadgeCheck aria-hidden="true" /> Aplicación verificada</span>
              <span><Settings2 aria-hidden="true" /> Diagnóstico antes de intervenir</span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="contact-grid page-shell">
            {business.mapsEmbedUrl ? (
              <div className="map-live">
                <iframe
                  src={business.mapsEmbedUrl}
                  title={`Ubicación de ${business.displayName}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                {business.mapsUrl && (
                  <a className="map-directions" href={business.mapsUrl} target="_blank" rel="noreferrer">
                    <MapPin aria-hidden="true" /> Cómo llegar
                  </a>
                )}
              </div>
            ) : (
              <div className="map-placeholder" aria-label="Ubicación pendiente de confirmar">
                <div className="map-route" aria-hidden="true"><Route /></div>
                <span className="map-coordinate">44</span>
                <div className="map-status">
                  <MapPin aria-hidden="true" />
                  <div><strong>Ubicación</strong><span>PENDIENTE_DE_CONTENIDO</span></div>
                </div>
              </div>
            )}
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light">Contacto y ubicación</p>
              <h2>Coordinemos la consulta.</h2>
              <p>{hasVerifiedContact
                ? "Elegí el canal que prefieras o acercate al taller dentro del horario de atención."
                : hasVerifiedLocation
                  ? business.whatsappE164
                    ? "Escribinos por WhatsApp o email, o acercate al taller. Los horarios se publicarán cuando estén verificados."
                    : business.email
                      ? "Escribinos por email o acercate al taller. WhatsApp y los horarios se publicarán cuando estén verificados."
                    : "La ubicación ya está confirmada. Los canales oficiales y los horarios se incorporarán cuando sean verificados por VIALCAMPO 44."
                  : "Los canales oficiales, la dirección y los horarios se incorporarán cuando sean confirmados por VIALCAMPO 44."
              }</p>
              <div className="contact-channel-actions" aria-label="Canales para realizar una consulta">
                {contactWhatsappHref && (
                  <a className="contact-channel contact-channel-whatsapp" href={contactWhatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle aria-hidden="true" /> Escribir por WhatsApp
                  </a>
                )}
                {contactEmailHref && (
                  <a className="contact-channel contact-channel-email" href={contactEmailHref}>
                    <Mail aria-hidden="true" /> Enviar un email
                  </a>
                )}
              </div>
              {!hasVerifiedContact && (
                <div className="pending-contact" role="status">
                  <span>PENDIENTE_DE_CONTENIDO</span>
                  <p>{hasVerifiedLocation
                    ? business.whatsappE164
                      ? "Los horarios se publicarán cuando estén verificados."
                      : "No publicamos teléfonos ni horarios sin verificar."
                    : "No publicamos teléfonos, direcciones ni horarios sin verificar."
                  }</p>
                </div>
              )}
              <dl className="contact-data">
                <div>
                  <dt><MessageCircle /> WhatsApp</dt>
                  <dd>
                    {contactWhatsappHref ? (
                      <a href={contactWhatsappHref} target="_blank" rel="noreferrer">
                        {business.phoneDisplay ?? business.whatsappE164}
                      </a>
                    ) : "A confirmar"}
                  </dd>
                </div>
                <div><dt><MapPin /> Dirección</dt><dd>{business.addressDisplay || "A confirmar"}</dd></div>
                <div><dt><Clock3 /> Horarios</dt><dd>{business.openingHours ?? "A confirmar"}</dd></div>
                {business.email && <div><dt><Mail /> Correo</dt><dd><a href={contactEmailHref ?? `mailto:${business.email}`}>{business.email}</a></dd></div>}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
