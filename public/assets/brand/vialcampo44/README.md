# Kit de marca VIALCAMPO 44

Activos preparados a partir de los logotipos oficiales entregados en JPEG. Los archivos originales se conservan sin modificaciones en `source/`.

## Archivos recomendados

- `vialcampo44-wordmark-color.png`: logotipo principal, fondo transparente.
- `vialcampo44-wordmark-color.webp`: versión web liviana del logotipo principal.
- `vialcampo44-compact-color.png`: isotipo/logotipo compacto VC44, fondo transparente.
- `vialcampo44-compact-color.webp`: versión web liviana del logotipo compacto.

Las variantes `*-source-preserved.*` conservan la textura y las pequeñas variaciones de color propias del JPEG original. Las versiones sin ese sufijo son las maestras recomendadas: mantienen el dibujo original, eliminan el fondo y reconstruyen colores planos para evitar halos blancos.

## Uso

- Usar preferentemente sobre fondos blancos o muy claros.
- Mantener una zona libre mínima equivalente a la altura de la barra superior.
- No estirar, inclinar, recolorear ni modificar la proporción del logo.
- Para encabezados amplios, usar el wordmark. Para favicon, avatar o espacios compactos, usar VC44.
- Los colores fueron muestreados de los JPEG suministrados; no sustituyen una especificación oficial Pantone, CMYK o de imprenta.

## Colores digitales muestreados

- Wordmark azul: `#004474`
- Wordmark verde: `#006420`
- Compacto azul: `#005080`
- Compacto verde: `#007004`

Los tokens reutilizables están disponibles en `brand-tokens.css` y `brand-colors.json`.

## Control de calidad

Las transparencias se generaron de forma determinista desde los originales, sin redibujar letras ni ornamentos. Las vistas de control sobre fondo oscuro están en `previews/` y no deben publicarse como logos.
