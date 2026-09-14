import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found page-shell">
        <span aria-hidden="true">44</span>
        <p className="eyebrow">Ruta no encontrada</p>
        <h1>Esta página no está en el recorrido.</h1>
        <p>Podés volver al inicio o continuar por el catálogo técnico.</p>
        <div>
          <Link className="button" href="/"><ArrowLeft size={18} /> Ir al inicio</Link>
          <Link className="button button-outline" href="/catalogo">Ver catálogo</Link>
        </div>
      </main>
    </>
  );
}
