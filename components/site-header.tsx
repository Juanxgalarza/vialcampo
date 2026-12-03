import Image from "next/image";
import Link from "next/link";
import { HeaderNavigation } from "@/components/header-navigation";
import { whatsappHref } from "@/content/business";

export function SiteHeader() {
  const contactHref = whatsappHref() ?? "/#contacto";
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

        <HeaderNavigation contactHref={contactHref} />
      </div>
    </header>
  );
}
