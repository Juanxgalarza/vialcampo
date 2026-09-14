import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { business } from "@/content/business";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-shell">
        <div>
          <Image
            src="/assets/brand/vialcampo44/vialcampo44-wordmark-color.png"
            alt="VIALCAMPO 44"
            width={1542}
            height={376}
          />
          <p>Mecánica, sistemas y repuestos para vehículos de trabajo.</p>
          {business.mapsUrl && (
            <a
              className="footer-address"
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin aria-hidden="true" />
              <span>{business.addressDisplay}</span>
            </a>
          )}
          {business.email && (
            <a className="footer-email" href={`mailto:${business.email}`}>
              <Mail aria-hidden="true" /> {business.email}
            </a>
          )}
        </div>
        <nav aria-label="Navegación de pie de página">
          <Link href="/#servicios">Servicios</Link>
          <Link href="/#vigia">VIGIA</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/#contacto">Contacto</Link>
        </nav>
      </div>
      <div className="footer-bottom page-shell">
        <span>© {new Date().getFullYear()} VIALCAMPO 44</span>
        <span>Sitio en etapa de contenido</span>
      </div>
    </footer>
  );
}
