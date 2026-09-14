import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/site";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-media">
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
        <Link className="product-action" href="/#contacto">
          Consultar disponibilidad <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </article>
  );
}
