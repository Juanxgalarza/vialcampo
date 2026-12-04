import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import type { Product } from "@/content/site";

export function ProductCard({
  product,
  contactHref = "/#contacto",
  detailHref,
  onSelect,
}: {
  product: Product;
  contactHref?: string;
  detailHref?: string;
  onSelect?: () => void;
}) {
  const isExternalContact = contactHref.startsWith("https://");
  const content = (
    <>
      <div className={`product-media${product.imageFit === "cover" ? " product-media-cover" : ""}`}>
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 760px) 92vw, (max-width: 1100px) 45vw, 320px"
        />
        <span className="product-brand">{product.brand}</span>
      </div>
      <div className="product-body">
        <p className="product-code">Código · {product.sku}</p>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        <div className="product-meta">
          <span>{product.categoryLabel}</span>
          <span>{product.applicationLabel}</span>
        </div>
        {onSelect ? (
          <span className="product-action">
            Ver información <ArrowUpRight aria-hidden="true" size={18} />
          </span>
        ) : detailHref ? (
          <Link className="product-action" href={detailHref}>
            Ver ficha completa <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        ) : (
          <Link
            className="product-action"
            href={contactHref}
            target={isExternalContact ? "_blank" : undefined}
            rel={isExternalContact ? "noreferrer" : undefined}
          >
            Consultar disponibilidad <WhatsappIcon width={18} height={18} />
          </Link>
        )}
      </div>
    </>
  );

  if (onSelect) {
    return (
      <button
        className="product-card product-card-button"
        type="button"
        aria-haspopup="dialog"
        onClick={onSelect}
      >
        {content}
      </button>
    );
  }

  return (
    <article className="product-card">
      {content}
    </article>
  );
}
