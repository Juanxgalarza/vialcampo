"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { InquiryModal } from "@/components/inquiry-modal";
import type { Service } from "@/content/site";

export type ServiceCardItem = Service & {
  emailHref: string | null;
  whatsappHref: string | null;
};

export function ServiceCards({ services }: { services: ServiceCardItem[] }) {
  const [selected, setSelected] = useState<ServiceCardItem | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="service-grid">
        {services.map((service, index) => (
          <button
            className={`service-card service-card-${index + 1}`}
            type="button"
            aria-haspopup="dialog"
            onClick={() => setSelected(service)}
            key={service.id}
          >
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 760px) 94vw, 50vw"
            />
            <span className="service-overlay">
              <span className="service-tags">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </span>
              <span className="service-card-title">{service.name}</span>
              <span className="service-card-summary">{service.summary}</span>
              <span className="service-cta">
                Ver información <ArrowRight aria-hidden="true" size={18} />
              </span>
            </span>
          </button>
        ))}
      </div>

      <InquiryModal
        item={selected ? {
          id: selected.id,
          title: selected.name,
          tags: selected.tags,
          image: selected.image,
          summary: selected.summary,
          details: selected.details,
          whatsappHref: selected.whatsappHref,
          emailHref: selected.emailHref,
          detailHref: `/servicios/${selected.id}`,
        } : null}
        onClose={closeModal}
      />
    </>
  );
}
