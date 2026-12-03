"use client";

import { Mail, Wrench, X } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";

type ContactToastProps = {
  emailHref: string | null;
  whatsappHref: string | null;
};

export function ContactToast({ emailHref, whatsappHref }: ContactToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsVisible(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isVisible]);

  if (!isVisible || (!emailHref && !whatsappHref)) return null;

  return (
    <aside className="contact-toast" role="region" aria-live="polite" aria-label="Canales de contacto">
      <button
        className="contact-toast-close"
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Cerrar opciones de contacto"
      >
        <X aria-hidden="true" />
      </button>
      <div className="contact-toast-heading">
        <span className="contact-toast-icon" aria-hidden="true"><Wrench /></span>
        <div>
          <span className="contact-toast-kicker">¿Necesitás una consulta técnica?</span>
          <strong>Hablemos de tu vehículo.</strong>
        </div>
      </div>
      <p>
        <span className="contact-toast-copy-desktop">
          Contanos qué necesitás y te orientamos sobre el servicio o repuesto adecuado.
        </span>
        <span className="contact-toast-copy-mobile">
          Contanos qué necesitás y te orientamos.
        </span>
      </p>
      <div className="contact-toast-actions">
        {whatsappHref && (
          <a href={whatsappHref} target="_blank" rel="noreferrer">
            <WhatsappIcon />
            <span className="contact-toast-action-long">Escribir por </span>WhatsApp
          </a>
        )}
        {emailHref && (
          <a href={emailHref}>
            <Mail aria-hidden="true" />
            <span className="contact-toast-action-long">Enviar un </span>email
          </a>
        )}
      </div>
    </aside>
  );
}
