# Informe funcional — VIALCAMPO 44

Estado: base de producto para diseño e implementación  
Fecha del relevamiento: 22 de agosto de 2026  
Alcance: landing institucional, servicios de mecánica integral, representación/servicio VIGIA, catálogo de repuestos sin precios, ubicación y contacto.

## 1. Propósito del documento

Este documento define qué debe construir un agente, qué información debe solicitar antes de publicar y cómo comprobar que el resultado cumple su objetivo. No es todavía una especificación visual cerrada ni autoriza a inventar datos comerciales.

La primera versión debe permitir que una persona responda rápidamente:

1. ¿VIALCAMPO 44 atiende el tipo de vehículo o problema que tengo?
2. ¿Es un taller confiable y realmente trabaja con VIGIA?
3. ¿Tiene o puede conseguir el repuesto que necesito?
4. ¿Dónde está, cuándo atiende y cómo me contacto?

La conversión primaria es iniciar una consulta calificada por WhatsApp. Las conversiones secundarias son llamar, abrir la ubicación en Maps o enviar el formulario.

## 2. Supuestos y datos pendientes

El nombre comercial confirmado es **VIALCAMPO 44**. No se encontró una presencia pública inequívoca con ese nombre durante el relevamiento. El agente no debe deducir domicilio, teléfono, razón social, horarios, años de experiencia ni certificaciones.

Antes de publicar se necesitan:

- Dirección completa y coordenadas.
- Número principal de WhatsApp y teléfono alternativo.
- Correo electrónico.
- Horarios de atención y guardias, si existen.
- Instagram, Facebook u otras redes oficiales.
- Logo de VIALCAMPO 44 en SVG o PNG de alta resolución.
- Evidencia y texto autorizado para comunicar “Servicio oficial VIGIA”.
- Lineamientos de uso del logo y material de VIGIA.
- Lista real de servicios y tipos de vehículos atendidos.
- Categorías y productos iniciales del catálogo.
- Cobertura geográfica y modalidades de atención.
- Garantías, certificaciones, medios de pago y trayectoria que puedan demostrarse.
- Fotografías propias del taller, equipo, trabajos y repuestos.

Todo dato pendiente debe mostrarse en desarrollo como `PENDIENTE_DE_CONTENIDO`, nunca como contenido ficticio visible al usuario.

## 3. Relevamiento online

### 3.1 Referencias principales

| Referencia | Qué funciona | Aplicación en VIALCAMPO 44 | Qué no copiar |
|---|---|---|---|
| [VIGIA](https://vigia.com/es-es) | Explica primero el resultado del producto: seguridad, presión constante, ahorro y continuidad de marcha. Separa aplicaciones por tipo de vehículo. | Presentar el beneficio operativo de VIGIA antes de enumerar modelos o piezas. Usar únicamente textos y material autorizados. | No duplicar íntegramente la arquitectura, textos, imágenes ni identidad de la marca. |
| [Bosch Car Service Argentina](https://am.boschcarservice.com/ar/es/) | Organiza servicios por necesidad reconocible y mantiene turno/buscador como acciones dominantes. Usa el respaldo de una marca conocida como prueba. | Agrupar mecánica integral en categorías claras y destacar la relación oficial con VIGIA como prueba, no como decoración. | No intentar parecer una red multinacional ni llenar la portada con promociones rotativas. |
| [Gemat Talleres Integrales](https://gemattalleresintegrales.com/) | Hero específico para transporte pesado, fotografías propias, servicios extensos, certificación, trabajos realizados, mapa y WhatsApp. | Es la referencia más cercana para confianza industrial, prueba visual y contacto local. | Su página es muy extensa; evitar que la landing de VIALCAMPO 44 supere lo necesario para decidir y consultar. |
| [CIRCAM](https://circam.com.ar/) | Expone rápido el alcance: venta, reparación, mantenimiento y modificaciones. Combina estadísticas demostrables con imágenes de planta y accesos a contacto. | Adoptar la síntesis entre repuestos y taller, siempre que las cifras puedan respaldarse. | Evitar métricas de relleno y múltiples CTA que compitan entre sí. |
| [Rodados Pesados](https://rodadospesados.com.ar/) | Cuenta una historia verosímil del taller y desarrolla cada servicio con lenguaje orientado a rendimiento y seguridad. | Usar historia real y consecuencias prácticas: menos parada, mayor seguridad, vida útil. | No usar párrafos demasiado largos en la portada. |
| [RodaCam](https://rodacamcamiones.com.ar/taller/) | Referencia argentina de taller integral y agente oficial VIGIA; combina especialidades, logos de respaldo y consulta técnica. | Sirve para calibrar cómo comunicar el servicio VIGIA dentro de una oferta integral. | Evitar formularios anticuados, escasa jerarquía y texto institucional genérico. |
| [Taller Mecánico ST](https://www.mecanicaintegralst.com.ar/) | Hero directo, servicios breves, llamada inmediata, formulario con vehículo y mapa visible. | Buena referencia de MVP local centrado en móvil. | No depender solo de tarjetas genéricas ni afirmar “atención inmediata” sin operación que lo sostenga. |
| [Docta Rep](https://www.doctarep.com.ar/catalogo/) | Catálogo sin precio con búsqueda, filtros por categoría y marca, ficha y consulta por WhatsApp. | Patrón principal para el catálogo de VIALCAMPO 44. | No cargar miles de productos sin taxonomía, imágenes o datos consistentes. |
| [TEA Distribuidora](https://teadistribuidora.com.ar/) | Explica claramente el flujo “buscar → verificar compatibilidad/stock/precio → coordinar”. | Convertir la ausencia de precio en un servicio de verificación, no en una carencia. | No comunicar compra online si la operación real termina por asesoramiento. |
| [FactoryParts](https://www.factoryparts.com.ar/) | Catálogo por transporte pesado, referencias cruzadas, descarga y argumento de stock/distribución. | Útil para diseñar taxonomía y búsqueda por código o aplicación. | No prometer disponibilidad inmediata o alcance nacional sin confirmación. |
| [Heavy Parts AI](https://www.heavyparts.ai/) | Búsqueda centrada en número de pieza, modelo, compatibilidad, equivalencias y diagramas. | Inspiración de largo plazo para un catálogo técnico. | La búsqueda por IA y millones de registros quedan fuera del MVP. |

Como contraste, los relevamientos de [Colorlib](https://colorlib.com/wp/auto-repair-website-examples/) y [CompareMechanic](https://comparemechanic.com/article/auto-repair-shop-websites-2026) coinciden en cuatro necesidades: legitimidad, servicios claros, ubicación/horarios y contacto sencillo. Se toman como síntesis secundaria, no como fuente visual principal.

### 3.2 Patrones que deben adoptarse

- Teléfono o WhatsApp accesible sin desplazarse, especialmente en móvil.
- Fotografías propias que prueben instalaciones, equipo y trabajo real.
- Servicios nombrados como los busca el cliente, no según la estructura interna del taller.
- Datos concretos de ubicación y horarios cerca del primer CTA y repetidos al final.
- Marca/certificación oficial como señal de confianza verificable.
- Catálogo navegable sin precios con una acción inequívoca: “Consultar disponibilidad”.
- Consulta enriquecida con código de producto y datos del vehículo.
- Mapa acompañado por dirección textual y enlace externo a navegación.
- Páginas específicas para servicios importantes, útiles para SEO local.
- Estados de error y ausencia que ayuden a continuar por WhatsApp.

### 3.3 Errores frecuentes que deben evitarse

- Hero genérico con una foto de stock y frases como “calidad y compromiso”.
- Carruseles automáticos que esconden la propuesta principal.
- Catálogos que parecen tiendas aunque no permiten comprar.
- Precios ficticios, “$0”, botones “Comprar” o carrito vacío.
- Formularios largos antes de haber generado confianza.
- Fotos sin texto alternativo, excesivamente pesadas o sin dimensiones reservadas.
- Mapas que sustituyen la dirección textual.
- Logos de marcas presentados sin autorización o contexto.
- Métricas no demostrables, testimonios inventados o estrellas sin fuente.
- Menús con demasiadas categorías y múltiples CTA equivalentes.

## 4. Definición del producto

### 4.1 Audiencias prioritarias

1. Propietario o conductor que necesita resolver una falla o mantenimiento.
2. Responsable de una flota que busca reducir tiempos de parada.
3. Empresa de transporte, agro o actividad vial que necesita atención técnica.
4. Persona que busca un repuesto por código, fotografía o aplicación.
5. Usuario de VIGIA que necesita instalación, revisión, reparación o repuesto.

### 4.2 Tareas principales del usuario

- Reconocer si el taller atiende su vehículo o sistema.
- Revisar servicios y especialidades.
- Entender qué aporta el sistema VIGIA.
- Buscar un repuesto por texto, código, categoría, marca o aplicación.
- Enviar una consulta con suficiente contexto técnico.
- Abrir WhatsApp, llamar o navegar hasta el taller.
- Confirmar horarios y canales de atención.

### 4.3 Fuera de alcance del MVP

- Comercio electrónico, pagos y carrito.
- Precios públicos o presupuestos automáticos.
- Reserva de turnos con disponibilidad en tiempo real.
- Login de clientes, historial de reparaciones o gestión de flota.
- Sincronización con inventario o ERP.
- Chatbot o búsqueda generativa.
- Panel administrativo, salvo que se confirme la necesidad de actualización frecuente.

## 5. Arquitectura de información

### 5.1 Rutas recomendadas

| Ruta | Objetivo | MVP |
|---|---|---:|
| `/` | Landing institucional y entrada a todos los recorridos | Sí |
| `/catalogo` | Catálogo de repuestos sin precios | Sí si hay al menos 12 productos reales; en caso contrario, sección dentro de `/` |
| `/catalogo/[slug]` | Ficha indexable y compartible de un repuesto | Recomendado |
| `/servicios/[slug]` | Detalle de servicios de alta intención | Fase 1.1 |
| `/vigia` | Servicio oficial, aplicaciones y consultas VIGIA | Fase 1.1 o MVP si es el diferencial principal |
| `/contacto` | Alternativa accesible al ancla de contacto | Opcional |
| `/privacidad` | Tratamiento de datos del formulario y analítica | Sí si se recolectan datos |

La navegación principal debe contener: Inicio, Servicios, VIGIA, Repuestos, Nosotros y Contacto. En escritorio debe haber un CTA “Consultar por WhatsApp”. En móvil debe existir una barra o botón persistente accesible que no tape contenido ni controles.

## 6. Especificación funcional de la landing

### FR-001 — Encabezado

- Mostrar logo VIALCAMPO 44 con enlace al inicio.
- Navegación por anclas o rutas reales.
- Mostrar CTA de WhatsApp.
- Mantener contraste y foco visible.
- En móvil usar menú compacto con cierre por Escape y devolución de foco.

### FR-002 — Hero

- Usar una fotografía propia dominante: taller, vehículo pesado o trabajo técnico real.
- Comunicar en una línea qué hace la empresa, para quién y dónde.
- Incluir CTA primario “Consultar por WhatsApp”.
- Incluir CTA secundario “Ver servicios” o “Ver repuestos”.
- Mostrar una prueba breve y verificable: servicio oficial VIGIA, especialización o cobertura.
- No usar carrusel.

Plantilla orientativa, no texto final:

> Mecánica integral y soluciones VIGIA para vehículos de trabajo.  
> Diagnóstico, mantenimiento y repuestos con atención técnica en [LOCALIDAD].

### FR-003 — Franja de información inmediata

Debe condensar sin tarjetas innecesarias:

- Dirección/localidad.
- Horario actual o habitual.
- Tipo de vehículos atendidos.
- Teléfono o tiempo esperado de respuesta, solo si puede sostenerse.

### FR-004 — Servicios

- Mostrar entre 4 y 8 categorías reales.
- Cada servicio debe incluir nombre reconocible, descripción de una línea, imagen opcional y acción.
- Categorías preliminares sujetas a validación:
  - Mecánica integral.
  - Diagnóstico y electricidad.
  - Frenos y suspensión.
  - Motor y refrigeración.
  - Mantenimiento preventivo.
  - Instalación y servicio VIGIA.
- No listar servicios que el taller no presta.

### FR-005 — Bloque VIGIA

- Separarlo visualmente como diferencial técnico.
- Explicar el problema, el funcionamiento general y el resultado para la operación.
- Considerar aplicaciones: camiones/tractoras, remolques/semirremolques, autobuses y equipos autorizados.
- Acciones: “Consultar por instalación”, “Necesito servicio” y/o “Ver repuestos VIGIA”.
- Enlazar al sitio oficial de VIGIA cuando aporte contexto.
- Todo logo, fotografía, modelo y afirmación técnica debe provenir de material autorizado o de la fuente oficial.

### FR-006 — Vista previa del catálogo

- Mostrar categorías o una selección de productos reales.
- Permitir ir al catálogo completo.
- No mostrar precio, descuento, carrito ni estado de compra.
- Cada elemento debe decir “Consultar” o “Consultar disponibilidad”.

### FR-007 — Prueba de trabajo

- Galería curada de 4 a 8 imágenes propias, no un volcado completo.
- Cada imagen debe tener contexto: tipo de trabajo, sistema o unidad, sin divulgar datos del cliente.
- Incluir trayectoria, certificaciones, equipo o garantías únicamente si están documentados.
- Testimonios solo con autorización y fuente identificable.

### FR-008 — Nosotros

- Explicar origen, especialización y forma de trabajo en 80–150 palabras.
- Priorizar hechos sobre adjetivos.
- Presentar personas/equipo solo con autorización de imagen.

### FR-009 — Ubicación y contacto

- Mostrar dirección completa como texto seleccionable.
- Incluir mapa embebido responsive y título accesible.
- Incluir enlace “Cómo llegar” que abra Google Maps en una pestaña nueva.
- Mostrar horarios, teléfono, WhatsApp, correo y redes verificadas.
- Ofrecer un formulario breve opcional: nombre, teléfono/WhatsApp, vehículo y consulta.
- No exigir correo si la respuesta será por WhatsApp.
- El envío debe tener estados: enviando, enviado, error recuperable y validación de campos.

### FR-010 — Cierre y pie

- Repetir una sola acción dominante.
- Incluir nombre legal si corresponde, contacto, dirección y enlaces legales.
- Mostrar atribuciones y políticas necesarias para mapa, analítica y marcas.

## 7. Catálogo sin precios

### 7.1 Principio de interacción

La ausencia de precio debe explicarse como parte de la verificación técnica:

> Confirmamos compatibilidad, disponibilidad y condición antes de cotizar.

El flujo es:

`Buscar → identificar producto → aportar datos del vehículo → consultar disponibilidad y precio`

### 7.2 Búsqueda y filtros

- Búsqueda por nombre, código/SKU, descripción y equivalencias autorizadas.
- Filtro por categoría.
- Filtro por marca o fabricante.
- Filtro por aplicación/tipo de vehículo.
- Filtro VIGIA cuando corresponda.
- Botón “Limpiar filtros”.
- Contador de resultados.
- Estado vacío con alternativas: quitar filtros o enviar fotografía/código por WhatsApp.
- Los filtros deben reflejarse en la URL para compartir y volver atrás sin perder estado.

### 7.3 Tarjeta de producto

- Imagen con relación de aspecto constante.
- Nombre técnico.
- Código visible y copiable.
- Marca/categoría.
- Aplicación resumida cuando esté confirmada.
- Estado neutral: “Consultar disponibilidad”.
- Acciones: “Ver detalle” y “Consultar por WhatsApp”.

### 7.4 Ficha de producto

- Galería de imágenes.
- Nombre, código, marca y categoría.
- Descripción técnica breve.
- Compatibilidades verificadas y advertencia de validación final.
- Especificaciones estructuradas.
- Descargables oficiales, si están autorizados.
- Productos relacionados por categoría o aplicación.
- Consulta de WhatsApp precompletada con nombre, código y URL.

Mensaje sugerido:

> Hola, consulto por **[PRODUCTO]**, código **[SKU]**. Mi vehículo/equipo es **[DATO OPCIONAL]**. Enlace: [URL].

### 7.5 Datos mínimos de producto

```ts
type Product = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  brand?: string;
  categoryId: string;
  description: string;
  applications: string[];
  specifications: Array<{ label: string; value: string }>;
  images: AssetRef[];
  documents?: AssetRef[];
  featured: boolean;
  status: "active" | "on-request" | "discontinued";
  sortOrder: number;
  updatedAt: string;
};
```

El campo `status` es editorial y no debe interpretarse como stock en tiempo real.

## 8. Modelo de contenido

```ts
type AssetRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
};

type Service = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description?: string;
  image?: AssetRef;
  benefits?: string[];
  vehicleTypes?: string[];
  featured: boolean;
  sortOrder: number;
};

type BusinessContact = {
  displayName: "VIALCAMPO 44";
  legalName?: string;
  address: string;
  locality: string;
  province: string;
  postalCode?: string;
  latitude: number;
  longitude: number;
  phoneDisplay: string;
  phoneE164: string;
  whatsappE164: string;
  email: string;
  openingHours: Array<{ days: string; hours: string }>;
  mapsUrl: string;
  socialLinks: Array<{ network: string; url: string }>;
};
```

Para el MVP, estos datos pueden residir en archivos TypeScript/JSON versionados. Firestore se justifica solo si personal no técnico debe actualizar productos o contenido con frecuencia, hay más de un editor o se requiere sincronización sin despliegue.

## 9. Organización de assets

Cuando se entreguen las imágenes, el agente debe conservar originales y crear derivados optimizados sin sobrescribirlos.

```text
public/
  assets/
    brand/
      vialcampo44-logo.svg
      vialcampo44-isotipo.svg
      vigia-logo-autorizado.svg
    hero/
      hero-taller-desktop.webp
      hero-taller-mobile.webp
    services/
      mecanica-integral.webp
      diagnostico.webp
      frenos-suspension.webp
      servicio-vigia.webp
    catalog/
      [categoria]/
        [sku]-01.webp
        [sku]-02.webp
    workshop/
      taller-01.webp
      equipo-01.webp
    contact/
      fachada.webp
    source/
      README.md
```

Reglas:

- Nombres en minúsculas, sin espacios, descriptivos y estables.
- Mantener originales fuera de la entrega pública o en almacenamiento privado.
- Generar WebP/AVIF cuando sea útil y conservar PNG para transparencias necesarias.
- Reservar dimensiones para evitar CLS.
- Crear variante móvil del hero; no descargar la imagen de escritorio completa en pantallas pequeñas.
- No incrustar texto esencial dentro de las fotos.
- El `alt` describe propósito y contenido; las imágenes decorativas usan `alt=""`.
- Registrar procedencia, autorización y crédito en `source/README.md` o metadatos equivalentes.

## 10. Dirección visual preliminar

Esta dirección debe ajustarse al logo y fotografías reales cuando sean entregados.

### Tesis visual

**Precisión de ruta y taller real:** una identidad técnica, legible y robusta que combine señalética vial, marcas de inspección y fotografía documental del trabajo.

### Firma distintiva

Usar el “44” como coordenada visual: una gran marca recortada o línea de ruta que conecte hero, servicios y ubicación. Debe aportar identidad y orientación, no repetirse como adorno en todas las secciones.

### Tokens provisionales

- `asphalt`: `#171A1D`
- `steel`: `#30373D`
- `workshop-white`: `#F4F5F2`
- `signal-amber`: `#F2B705`
- `route-blue`: `#1E5B7A`
- `safety-red`: `#B62A2F`, reservado para alertas o acentos de marca autorizados

Tipografía sugerida:

- Display: familia condensada industrial como `Barlow Condensed` o equivalente.
- Cuerpo: `Source Sans 3` o equivalente de alta legibilidad.
- Datos/códigos: `IBM Plex Mono` o equivalente, solo para SKU, horarios y etiquetas técnicas.

No usar más de dos familias si el peso de descarga no se justifica. No convertir todo el sitio en negro y amarillo: la superficie principal debe ser clara y la oscuridad debe concentrarse en hero y bloques técnicos.

### Wireframe de referencia

```text
┌───────────────────────────────────────────────────────────┐
│ LOGO    Servicios  VIGIA  Repuestos  Nosotros  [WhatsApp]│
├───────────────────────────────────────────────────────────┤
│ FOTO REAL / MARCA 44                                     │
│ Mecánica integral + solución concreta + localidad        │
│ [Consultar por WhatsApp] [Ver servicios]                 │
├───────────────────────────────────────────────────────────┤
│ Dirección              Horarios              Vehículos    │
├───────────────────────────────────────────────────────────┤
│ Servicios principales, con jerarquía editorial           │
├───────────────────────────────────────────────────────────┤
│ VIGIA: problema → sistema → beneficio → consulta          │
├───────────────────────────────────────────────────────────┤
│ Repuestos: buscar / categorías / productos destacados     │
├───────────────────────────────────────────────────────────┤
│ Fotografías de trabajos + pruebas verificables            │
├───────────────────────────────────────────────────────────┤
│ Nosotros                                                   │
├──────────────────────────────┬────────────────────────────┤
│ Mapa                         │ Dirección, horario, canales│
│                              │ y formulario breve         │
├──────────────────────────────┴────────────────────────────┤
│ CTA final + footer                                        │
└───────────────────────────────────────────────────────────┘
```

## 11. WhatsApp, mapa y formularios

### WhatsApp

- Usar `https://wa.me/[E164]?text=[URL_ENCODED_TEXT]`.
- Diferenciar origen: hero, servicio, VIGIA, producto o contacto.
- No incluir datos sensibles automáticamente.
- Mantener el mismo verbo “Consultar” en enlace, evento analítico y confirmaciones.

### Mapa

- Preferir Google Maps Embed con clave restringida por dominio o un embed oficial sin datos inventados.
- Proporcionar alternativa textual y enlace de navegación.
- Cargarlo de forma diferida para no perjudicar el primer render.
- Si la política de privacidad exige consentimiento previo, mostrar placeholder con botón “Cargar mapa”.

### Formulario

- Validar del lado del cliente y del servidor.
- Aplicar límite de frecuencia y protección anti-spam apropiada.
- No enviar secretos al navegador.
- Registrar lo mínimo necesario y definir plazo de conservación.
- Respuesta de éxito: indicar canal y plazo real esperado.
- Respuesta de error: conservar lo escrito y ofrecer WhatsApp/teléfono.

## 12. SEO local y datos estructurados

- Un único `h1` que incluya servicio principal y localidad real.
- `title` y descripción únicos por ruta.
- URLs legibles y estables.
- Datos consistentes de nombre, dirección y teléfono.
- `LocalBusiness` o subtipo adecuado en JSON-LD con dirección, coordenadas, horario, teléfono y URL verificables.
- `Service` para páginas de servicio y `Product` para fichas, sin inventar `offers` ni precio.
- Sitemap, robots y canonical.
- Open Graph con fotografía propia.
- Texto útil alrededor del mapa; el iframe no aporta suficiente contexto indexable.
- No crear páginas por ciudad donde la empresa no atiende realmente.
- Las compatibilidades y especificaciones deben ser texto HTML, no solo imágenes/PDF.

## 13. Accesibilidad y responsive

- Cumplir WCAG 2.2 AA como objetivo.
- Navegación completa por teclado y foco visible.
- Contraste mínimo adecuado; no depender solo del color.
- Áreas táctiles de al menos 44 × 44 CSS px.
- Formularios con etiquetas reales, instrucciones y errores asociados.
- Menú móvil y diálogos con gestión correcta de foco.
- Respetar `prefers-reduced-motion`.
- No reproducir video o carrusel automáticamente.
- Orden de lectura coherente sin CSS.
- Probar 320, 375, 768, 1024 y 1440 px, además de zoom al 200 %.

## 14. Rendimiento y calidad técnica

- Objetivos de campo en percentil 75: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1.
- Imágenes responsive con `srcset`/componente equivalente.
- Hero prioritario, resto con lazy loading.
- Evitar dependencias pesadas para iconos, sliders o animaciones.
- Cargar mapa después del contenido principal.
- Fuente con `font-display: swap` y subconjuntos necesarios.
- Renderizar contenido crítico y catálogo de forma indexable.
- No depender de JavaScript para mostrar teléfono, dirección o servicios esenciales.
- Página 404 útil con acceso a inicio, catálogo y contacto.

## 15. Analítica mínima

Eventos recomendados, sin enviar texto libre ni datos personales:

- `contact_whatsapp_click` con `source`.
- `contact_phone_click` con `source`.
- `maps_directions_click`.
- `catalog_search` con cantidad de resultados; evitar registrar términos potencialmente sensibles.
- `catalog_filter_change`.
- `product_view` con ID interno.
- `product_inquiry_click` con ID interno.
- `contact_form_success` y `contact_form_error`.

La analítica debe respetar consentimiento y política aplicable. Los eventos nunca prueban por sí solos que una conversación o venta se concretó.

## 16. Seguridad y privacidad

- Secretos y credenciales solo en variables seguras del servidor/Secret Manager.
- Cloud Run con cuenta de servicio de mínimo privilegio.
- Validación y límites en todo endpoint público.
- Encabezados de seguridad compatibles con mapa y recursos reales.
- Dependencias bloqueadas y actualizadas.
- Logs sin contenido completo de consultas ni datos innecesarios.
- Política de privacidad enlazada junto al formulario.
- Revisar autorización de uso de marcas, testimonios, matrículas y rostros.
- Si se adopta Firestore, no habilitar acceso público general; definir claramente si el acceso será solo desde backend o desde cliente.

## 17. Arquitectura técnica sugerida

Para una primera versión:

- Next.js + TypeScript.
- Contenido estático versionado para servicios, empresa y catálogo inicial.
- Cloud Run como servicio público.
- Cloud Storage para originales o grandes volúmenes; assets optimizados pueden acompañar el build según escala.
- Endpoint server-side para formulario, si se implementa.
- Secret Manager para credenciales.
- Firestore solo cuando exista una necesidad editorial real.

El contenedor debe escuchar en `0.0.0.0` y utilizar el puerto inyectado por Cloud Run. El despliegue y los permisos se definirán con las skills `cloud-run-basics`, `gcloud` y `google-cloud-storage-basics`.

## 18. Criterios de aceptación

### Contenido y conversión

- [ ] En menos de 10 segundos se entiende qué hace VIALCAMPO 44, para quién y dónde.
- [ ] WhatsApp, teléfono, dirección y horarios son visibles y verificables.
- [ ] La relación con VIGIA está comunicada con evidencia y material autorizado.
- [ ] No hay precios, carritos ni señales falsas de comercio electrónico.
- [ ] Toda ficha de producto conduce a una consulta con contexto.
- [ ] El mapa coincide con la dirección y el enlace de navegación.

### Catálogo

- [ ] Búsqueda y filtros pueden combinarse y limpiarse.
- [ ] Los filtros sobreviven al historial y pueden compartirse por URL.
- [ ] El estado vacío ofrece una salida útil.
- [ ] SKU, imágenes, categorías y aplicaciones provienen de datos reales.
- [ ] La consulta de WhatsApp contiene producto, código y URL correctos.

### Calidad

- [ ] No existen enlaces rotos ni errores de consola relevantes.
- [ ] Todas las rutas se prueban en móvil y escritorio.
- [ ] Teclado, foco, contraste y reduced motion están verificados.
- [ ] Se alcanzan los objetivos de rendimiento o se documentan excepciones.
- [ ] No se publican placeholders, testimonios o cifras inventadas.
- [ ] La metadata social y SEO usa datos reales.

### Operación

- [ ] Existe un procedimiento documentado para actualizar servicios y productos.
- [ ] El formulario tiene protección anti-spam, validación y canal de recuperación.
- [ ] Los eventos analíticos no contienen información personal.
- [ ] Se probó una versión desplegable en Cloud Run.

## 19. Secuencia recomendada para el agente implementador

1. Leer este documento completo.
2. Inventariar los datos pendientes y solicitar únicamente los que bloqueen el siguiente hito.
3. Recibir y clasificar imágenes; registrar procedencia y autorización.
4. Confirmar arquitectura de rutas según cantidad real de productos y servicios.
5. Proponer dos direcciones visuales basadas en la identidad real; seleccionar una.
6. Crear tokens, tipografía, layout y componentes base.
7. Implementar primero hero, servicios, VIGIA, contacto y mapa con datos reales.
8. Implementar catálogo y consulta por WhatsApp.
9. Agregar SEO, JSON-LD, privacidad y analítica.
10. Ejecutar pruebas funcionales, responsive, accesibilidad y rendimiento.
11. Preparar contenedor y despliegue Cloud Run.
12. Realizar revisión visual final con capturas comparables antes de entregar.

## 20. Decisiones que debe tomar el propietario

1. ¿La página se orienta principalmente a camiones/transporte pesado, maquinaria vial/agro o también automóviles y utilitarios?
2. ¿El catálogo inicial tendrá productos individuales o solo familias/categorías?
3. ¿Quién actualizará productos y con qué frecuencia?
4. ¿La consulta debe abrir WhatsApp directamente o también almacenarse/enviarse por correo?
5. ¿Cuál es el domicilio exacto y el radio de atención?
6. ¿Qué uso de marca y recursos de VIGIA está formalmente autorizado?

Estas decisiones no impiden crear la estructura, pero bloquean contenido final, metadata local, mapa, catálogo real y publicación.
