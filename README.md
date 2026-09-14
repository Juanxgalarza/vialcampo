# VIALCAMPO 44 — sitio web

Landing institucional y catálogo técnico sin precios para VIALCAMPO 44. La primera versión usa contenido TypeScript versionado y está preparada para ejecutarse en Cloud Run.

## Estado por fases

1. Auditoría de informe y recursos: completa.
2. Sistema visual y base Next.js: completa.
3. Landing y catálogo: completa.
4. Responsive, interacción y accesibilidad base: completa.
5. QA y contenedor Cloud Run: completa para desarrollo; la publicación queda bloqueada por los datos comerciales pendientes.

## Desarrollo local

```bash
npm install
npm run assets:build
npm run dev
```

Validaciones:

```bash
npm run lint
npm run build
```

## Actualizar contenido

- Empresa y contacto: copiar `.env.example` como `.env.local` y completar los valores verificados.
- Dirección verificada y enlaces de mapa: `content/verified-business.json`.
- Servicios: `content/site.ts`, colección `services`.
- Catálogo: `content/site.ts`, colección `products`.
- Imágenes optimizadas: modificar `tools/prepare-site-assets.mjs` y ejecutar `npm run assets:build`.
- Los originales en `public/assets/source/` nunca se sobrescriben y se excluyen del contenedor.

Antes de publicar, `npm run content:check` informa qué datos reales siguen pendientes.

Mientras ese control no pase, `robots.txt` bloquea la indexación, el sitemap permanece vacío y no se emite JSON-LD local con datos incompletos.

Firestore no se incorpora en esta fase. Se justifica cuando varias personas necesiten editar el catálogo sin despliegues o exista una frecuencia real de actualización.

## Datos requeridos antes de publicar

- WhatsApp y teléfono oficiales.
- Dirección, coordenadas y enlace de Google Maps.
- Horarios.
- Correo y redes.
- Confirmación del alcance de servicios y vehículos atendidos.
- Texto y evidencia autorizados para comunicar “Servicio oficial VIGIA”.
- Dominio final para canonical, Open Graph y datos estructurados locales.

## Cloud Run

El `Dockerfile` genera la salida standalone de Next.js, escucha en `0.0.0.0` y utiliza `PORT=8080`. El endpoint `/api/health` permite una comprobación simple del servicio.

- **Step 1**: Syntax Validation via `gcloud help <leaf_command>`
  - Ejecutar `gcloud help run deploy`. Esta sintaxis fue validada localmente el 22 de agosto de 2026.
- **Step 2**: Parameter Verification (confirming required and optional flags, and explicitly checking if the `--dry-run` or `--validate-only` flag is supported)
  - Confirmar `PROJECT_ID`, `REGION`, permisos y facturación. La ayuda actual no ofrece `--dry-run` ni `--validate-only` para `run deploy`.
- **Step 3**: Dry-Run Command Proposal (If `--dry-run` or `--validate-only` is supported, there MUST be a `--dry-run` or `--validate-only` invocation before the next step.)
  - No aplica en la versión validada de `gcloud run deploy` porque ninguno de esos flags está soportado.
- **Step 4**: Command Proposal & Authorization (If the command is on the "Prohibited Operations" denylist, state that autonomous execution is forbidden, and the user MUST be explicitly asked for authorization to proceed. If the command is NOT on the denylist, propose or proceed with execution, while following *ALL* "Execution Constraints" below.)
  - El despliegue crea o actualiza recursos externos y debe ejecutarse únicamente con autorización explícita del propietario.

Comando propuesto, aún no ejecutado:

```bash
gcloud run deploy vialcampo44-web --source=. --region=REGION --project=PROJECT_ID --allow-unauthenticated --port=8080 --quiet
```
