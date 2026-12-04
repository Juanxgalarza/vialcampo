"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { InquiryModal } from "@/components/inquiry-modal";
import { ProductCard } from "@/components/product-card";
import {
  applications,
  categories,
  products,
} from "@/content/site";
import type { Product } from "@/content/site";

type Filters = {
  q: string;
  category: string;
  application: string;
};

function syncUrl(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.application) params.set("application", filters.application);
  const query = params.toString();
  window.history.replaceState(null, "", query ? `/catalogo?${query}` : "/catalogo");
}

type ProductContact = {
  emailHref: string | null;
  whatsappHref: string | null;
};

export function CatalogClient({
  initial,
  productContacts,
}: {
  initial: Filters;
  productContacts: Record<string, ProductContact>;
}) {
  const [filters, setFilters] = useState(initial);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const closeModal = useCallback(() => setSelectedProduct(null), []);

  function updateFilter<Key extends keyof Filters>(key: Key, value: Filters[Key]) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    syncUrl(next);
  }

  function resetFilters() {
    const next = { q: "", category: "", application: "" };
    setFilters(next);
    syncUrl(next);
  }

  const visibleProducts = useMemo(() => {
    const term = filters.q.trim().toLocaleLowerCase("es");
    return products.filter((product) => {
      const searchable = [
        product.name,
        product.sku,
        product.brand,
        product.categoryLabel,
        product.applicationLabel,
        ...(product.features ?? []),
        ...(product.seo?.keywords ?? []),
      ]
        .join(" ")
        .toLocaleLowerCase("es");
      return (
        (!term || searchable.includes(term)) &&
        (!filters.category || product.category === filters.category) &&
        (!filters.application || product.application === filters.application)
      );
    });
  }, [filters]);

  const hasFilters = Boolean(filters.q || filters.category || filters.application);

  return (
    <div className="catalog-shell">
      <form className="catalog-filters" onSubmit={(event) => event.preventDefault()}>
        <div className="filter-heading">
          <SlidersHorizontal aria-hidden="true" size={20} />
          <span>Filtrar catálogo</span>
        </div>
        <label className="search-field">
          <span>Buscar por nombre o código</span>
          <div>
            <Search aria-hidden="true" size={20} />
            <input
              type="search"
              value={filters.q}
              onChange={(event) => updateFilter("q", event.target.value)}
              placeholder="Ej.: NM 344"
            />
          </div>
        </label>
        <label>
          <span>Categoría</span>
          <select
            value={filters.category}
            onChange={(event) => updateFilter("category", event.target.value)}
          >
            <option value="">Todas las categorías</option>
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Aplicación</span>
          <select
            value={filters.application}
            onChange={(event) => updateFilter("application", event.target.value)}
          >
            <option value="">Todas las aplicaciones</option>
            {applications.map((application) => (
              <option key={application.value} value={application.value}>
                {application.label}
              </option>
            ))}
          </select>
        </label>
        {hasFilters && (
          <button className="clear-filters" type="button" onClick={resetFilters}>
            <X aria-hidden="true" size={17} /> Limpiar filtros
          </button>
        )}
      </form>

      <div className="catalog-results">
        <p className="results-count" aria-live="polite">
          {visibleProducts.length} {visibleProducts.length === 1 ? "resultado" : "resultados"}
        </p>
        {visibleProducts.length > 0 ? (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="eyebrow">Sin coincidencias</p>
            <h2>No encontramos un producto con esos filtros.</h2>
            <p>
              Probá con menos filtros o consultanos enviando una foto y el código de la pieza.
            </p>
            <button className="button" type="button" onClick={resetFilters}>
              Ver todo el catálogo
            </button>
          </div>
        )}
      </div>

      <InquiryModal
        item={selectedProduct ? {
          id: selectedProduct.id,
          title: selectedProduct.name,
          tags: [selectedProduct.brand, selectedProduct.sku],
          image: selectedProduct.image,
          summary: selectedProduct.summary,
          details: selectedProduct.features?.length
            ? [
                ...selectedProduct.features.slice(0, 4),
                "La compatibilidad y disponibilidad se confirman antes de cotizar.",
              ]
            : [
                `Código: ${selectedProduct.sku}`,
                `Marca: ${selectedProduct.brand}`,
                `Categoría: ${selectedProduct.categoryLabel}`,
                `Aplicación: ${selectedProduct.applicationLabel}`,
                "La compatibilidad y disponibilidad se confirman antes de cotizar.",
              ],
          whatsappHref: productContacts[selectedProduct.id]?.whatsappHref ?? null,
          emailHref: productContacts[selectedProduct.id]?.emailHref ?? null,
          detailHref: `/catalogo/${selectedProduct.slug}`,
        } : null}
        onClose={closeModal}
      />
    </div>
  );
}
