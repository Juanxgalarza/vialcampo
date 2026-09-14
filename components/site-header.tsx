import Image from "next/image";
import Link from "next/link";
import { whatsappHref } from "@/content/business";

const navItems = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#vigia", label: "VIGIA" },
  { href: "/catalogo", label: "Repuestos" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Ubicación" },
];

export function SiteHeader() {
  const contactHref = whatsappHref("header") ?? "/#contacto";
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-link" href="/" aria-label="VIALCAMPO 44, inicio">
          <Image
            src="/assets/brand/vialcampo44/vialcampo44-wordmark-color.png"
            alt="VIALCAMPO 44"
            width={1542}
            height={376}
            priority
          />
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-small header-cta" href={contactHref}>
          Consultar
        </Link>

        <details className="mobile-menu">
          <summary aria-label="Abrir menú">Menú</summary>
          <nav aria-label="Navegación móvil">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
