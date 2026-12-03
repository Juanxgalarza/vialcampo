"use client";

import { Mail, MessageCircle, Wrench, X } from "lucide-react";
import { useEffect, useState } from "react";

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
          <span>¿Necesitás una consulta técnica?</span>
          <strong>Hablemos de tu vehículo.</strong>
        </div>
      </div>
      <p>Contanos qué necesitás y te orientamos sobre el servicio o repuesto adecuado.</p>
      <div className="contact-toast-actions">
        {whatsappHref && (
          <a href={whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Escribir por WhatsApp
          </a>
        )}
        {emailHref && (
          <a href={emailHref}>
            <Mail aria-hidden="true" /> Enviar un email
          </a>
        )}
      </div>
    </aside>
  );
}
