"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";

const navItems = [
  { href: "/#servicios", label: "Servicios", sectionId: "servicios" },
  { href: "/#vigia", label: "VIGIA", sectionId: "vigia" },
  { href: "/catalogo", label: "Repuestos" },
  { href: "/#nosotros", label: "Nosotros", sectionId: "nosotros" },
  { href: "/#contacto", label: "Ubicación", sectionId: "contacto" },
];

export function HeaderNavigation({ contactHref }: { contactHref: string }) {
  const pathname = usePathname();
  const [activeSectionHref, setActiveSectionHref] = useState<string | null>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const activeHref = pathname.startsWith("/catalogo")
    ? "/catalogo"
    : pathname === "/"
      ? activeSectionHref
      : null;

  useEffect(() => {
    if (pathname !== "/") return;

    let animationFrame = 0;
    const updateActiveSection = () => {
      const marker = Math.min(180, window.innerHeight * 0.3);
      const current = navItems.find((item) => {
        if (!item.sectionId) return false;
        const section = document.getElementById(item.sectionId);
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= marker && rect.bottom > marker;
      });
      setActiveSectionHref(current?.href ?? null);
    };

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(updateActiveSection);
    };

    animationFrame = requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleScroll);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleScroll);
    };
  }, [pathname]);

  function renderNavLink(item: (typeof navItems)[number]) {
    const isActive = activeHref === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={isActive ? "nav-active" : undefined}
        aria-current={isActive ? (item.href === "/catalogo" ? "page" : "location") : undefined}
        onClick={() => {
          if (item.sectionId) setActiveSectionHref(item.href);
          if (mobileMenuRef.current) mobileMenuRef.current.open = false;
        }}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <>
      <nav className="desktop-nav" aria-label="Navegación principal">
        {navItems.map(renderNavLink)}
      </nav>

      <Link
        className="button button-small header-cta"
        href={contactHref}
        target={contactHref.startsWith("https://") ? "_blank" : undefined}
        rel={contactHref.startsWith("https://") ? "noreferrer" : undefined}
      >
        <WhatsappIcon width={18} height={18} /> Consultar
      </Link>

      <details className="mobile-menu" ref={mobileMenuRef}>
        <summary aria-label="Abrir menú">Menú</summary>
        <nav aria-label="Navegación móvil">
          {navItems.map(renderNavLink)}
          <Link
            href={contactHref}
            target={contactHref.startsWith("https://") ? "_blank" : undefined}
            rel={contactHref.startsWith("https://") ? "noreferrer" : undefined}
          >
            <WhatsappIcon width={18} height={18} /> WhatsApp
          </Link>
        </nav>
      </details>
    </>
  );
}
