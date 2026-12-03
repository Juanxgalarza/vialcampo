"use client";

import { Mail, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";

export type InquiryModalItem = {
  id: string;
  title: string;
  tags: string[];
  image: string;
  summary: string;
  details: string[];
  whatsappHref: string | null;
  emailHref: string | null;
  detailHref?: string;
};

export function InquiryModal({
  item,
  onClose,
}: {
  item: InquiryModalItem | null;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) return;
      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const titleId = `inquiry-modal-title-${item.id}`;

  return (
    <div
      className="inquiry-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="inquiry-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={modalRef}
      >
        <button
          className="inquiry-modal-close"
          type="button"
          aria-label="Cerrar información"
          onClick={onClose}
          ref={closeRef}
        >
          <X aria-hidden="true" />
        </button>
        <div className="inquiry-modal-media">
          <Image src={item.image} alt="" fill sizes="(max-width: 700px) 100vw, 40vw" />
          <span aria-hidden="true">44</span>
        </div>
        <div className="inquiry-modal-copy">
          <p className="eyebrow">{item.tags.join(" · ")}</p>
          <h2 id={titleId}>{item.title}</h2>
          <p>{item.summary}</p>
          <ul>
            {item.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <div className="inquiry-modal-contact">
            <strong>¿Querés consultar por esta opción?</strong>
            <span>El mensaje ya incluye esta selección. Elegí cómo enviarlo.</span>
          </div>
          <div className="inquiry-modal-actions">
            {item.whatsappHref && (
              <a className="inquiry-modal-whatsapp" href={item.whatsappHref} target="_blank" rel="noreferrer">
                <WhatsappIcon /> WhatsApp
              </a>
            )}
            {item.emailHref && (
              <a className="inquiry-modal-email" href={item.emailHref}>
                <Mail aria-hidden="true" /> Email
              </a>
            )}
            {item.detailHref && (
              <Link className="inquiry-modal-detail" href={item.detailHref}>
                Ver ficha completa
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
