import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VIALCAMPO 44 | Servicio Oficial VIGIA",
    short_name: "VIALCAMPO 44",
    description:
      "Mecánica, sistemas VIGIA y repuestos para vehículos de trabajo en La Plata.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#005486",
    lang: "es-AR",
    icons: [
      {
        src: "/assets/brand/vialcampo44/vialcampo44-compact-color.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
