export type Service = {
  id: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  details: string[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  brand: string;
  category: string;
  categoryLabel: string;
  application: string;
  applicationLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageFit?: "contain" | "cover";
  featured: boolean;
  status: "on-request";
  features?: string[];
  specifications?: Array<{
    label: string;
    value: string;
  }>;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    heading: string;
    paragraphs: string[];
  };
};

export const services: Service[] = [
  {
    id: "diagnostico-mecanico",
    name: "Diagnóstico y mecánica",
    summary:
      "Revisión técnica orientada a detectar la causa del problema y definir el trabajo necesario antes de intervenir.",
    image: "/assets/site/services/mecanica-integral.webp",
    imageAlt: "Técnico realizando una revisión en el compartimiento del motor",
    tags: ["Diagnóstico", "Mantenimiento"],
    details: [
      "Revisión inicial de síntomas y antecedentes de la unidad.",
      "Diagnóstico orientado a encontrar la causa antes de reemplazar piezas.",
      "Definición del trabajo necesario antes de intervenir o cotizar.",
    ],
  },
  {
    id: "sistemas-neumaticos",
    name: "Sistemas de neumáticos",
    summary:
      "Soluciones VIGIA de calibración y monitoreo para aplicaciones de transporte, agro y equipos de trabajo.",
    image: "/assets/site/services/neumaticos.webp",
    imageAlt: "Detalle de neumático de vehículo pesado con válvula instalada",
    tags: ["VIGIA", "Calibración"],
    details: [
      "Revisión de sistemas VIGIA instalados y sus componentes.",
      "Evaluación de compatibilidad según vehículo, neumático y aplicación.",
      "Consulta por calibración, mantenimiento, instalación o repuestos.",
    ],
  },
  {
    id: "gestion-flotas",
    name: "Tecnología para flotas",
    summary:
      "Equipamiento y sistemas para conocer el estado de la unidad y acompañar una operación más controlada.",
    image: "/assets/site/services/gestion-flotas.webp",
    imageAlt: "Camión de transporte pesado en ruta",
    tags: ["Gestya", "Monitoreo"],
    details: [
      "Soluciones para conocer el estado operativo de vehículos y equipos.",
      "Evaluación de necesidades de monitoreo según el tipo de flota.",
      "Orientación sobre equipamiento, instalación y alcance del sistema.",
    ],
  },
];

export const products: Product[] = [
  {
    id: "vigia-nm344",
    slug: "sistema-vigia-nm344",
    name: "Sistema de calibración NM 344",
    sku: "NM 344",
    brand: "VIGIA",
    category: "calibracion",
    categoryLabel: "Calibración de neumáticos",
    application: "transporte-pesado",
    applicationLabel: "Transporte pesado",
    summary: "Panel y componentes para aplicaciones compatibles con el sistema NM 344.",
    image: "/assets/site/catalog/panel-nm344.webp",
    imageAlt: "Panel de control VIGIA NM 344",
    featured: true,
    status: "on-request",
  },
  {
    id: "vigia-nm444",
    slug: "sistema-vigia-nm444",
    name: "Sistema de calibración NM 444",
    sku: "NM 444",
    brand: "VIGIA",
    category: "calibracion",
    categoryLabel: "Calibración de neumáticos",
    application: "transporte-pesado",
    applicationLabel: "Transporte pesado",
    summary: "Configuración VIGIA para el control de presión en aplicaciones compatibles.",
    image: "/assets/site/catalog/panel-nm444.webp",
    imageAlt: "Panel de control VIGIA NM 444",
    featured: true,
    status: "on-request",
  },
  {
    id: "vigia-linea500",
    slug: "protector-motor-linea-500",
    name: "Protector de motor Línea 500",
    sku: "LÍNEA 500",
    brand: "VIGIA",
    category: "proteccion-motor",
    categoryLabel: "Protección de motor",
    application: "vehiculos-trabajo",
    applicationLabel: "Vehículos de trabajo",
    summary: "Panel de protección y aviso para variables críticas del motor.",
    image: "/assets/site/catalog/protector-linea500.webp",
    imageAlt: "Panel VIGIA de la línea 500 para protección de motor",
    featured: true,
    status: "on-request",
  },
  {
    id: "vigia-purgador",
    slug: "purgador-automatico-vigia",
    name: "Purgador automático",
    sku: "PURGADOR VIGIA",
    brand: "VIGIA",
    category: "aire",
    categoryLabel: "Sistemas de aire",
    application: "transporte-pesado",
    applicationLabel: "Transporte pesado",
    summary: "Componente VIGIA para aplicaciones de aire en vehículos compatibles.",
    image: "/assets/site/catalog/purgador-vigia.webp",
    imageAlt: "Purgador automático VIGIA",
    featured: true,
    status: "on-request",
  },
  {
    id: "viesa-r26",
    slug: "aire-acondicionado-viesa-r26",
    name: "Aire acondicionado R26",
    sku: "R26",
    brand: "VIESA",
    category: "climatizacion",
    categoryLabel: "Climatización de cabina",
    application: "cabina",
    applicationLabel: "Camiones y cabinas",
    summary:
      "Aire acondicionado de 2200 W para mantener la cabina fresca y silenciosa con el motor del vehículo apagado.",
    image: "/assets/site/catalog/viesa-r26.webp",
    imageAlt: "Camión equipado con aire acondicionado VIESA R26 sobre la cabina",
    imageFit: "cover",
    featured: true,
    status: "on-request",
    features: [
      "Funciona con el motor del vehículo apagado utilizando la batería de la unidad.",
      "Compresor inverter y motor brushless para evitar picos sostenidos de consumo y reducir mantenimiento.",
      "Cinco velocidades y modos Normal, ECO, Turbo y Ventilación.",
      "Protecciones por baja y alta tensión, cortocircuito, inversión de polaridad y alta presión.",
      "Filtro de aire de fácil acceso, base con protección UV y montaje adaptable a distintas escotillas.",
    ],
    specifications: [
      { label: "Alimentación", value: "12 V / 24 V" },
      { label: "Capacidad de enfriamiento", value: "2200 W" },
      { label: "Consumo modo Normal", value: "40 A (12 V) / 18 A (24 V)" },
      { label: "Consumo modo Turbo", value: "55 A (12 V) / 28 A (24 V)" },
      { label: "Rango de temperatura", value: "17 °C a 30 °C" },
      { label: "Refrigerante", value: "R134a · 550 g" },
      { label: "Peso", value: "26,5 kg (12 V) / 30,5 kg (24 V)" },
      { label: "Dimensiones", value: "185 × 895 × 845 mm (alto × ancho × profundidad)" },
      { label: "Garantía", value: "1 año" },
    ],
    seo: {
      title: "Aire acondicionado VIESA R26 para camiones en La Plata",
      description:
        "Aire acondicionado VIESA R26 de 2200 W para cabinas, 12/24 V y motor apagado. Consultá compatibilidad e instalación en VIALCAMPO 44, La Plata.",
      keywords: [
        "aire acondicionado VIESA R26",
        "aire acondicionado para camión",
        "aire acondicionado 12 V 24 V",
        "climatización de cabina",
        "VIESA La Plata",
      ],
      heading: "Confort térmico durante el descanso, sin encender el motor.",
      paragraphs: [
        "El VIESA R26 es un aire acondicionado para cabinas de camiones y vehículos de trabajo que mantiene el confort térmico con el motor apagado. Su circuito frigorífico cerrado utiliza refrigerante R134a y se ofrece en versiones de 12 y 24 V.",
        "La tecnología inverter regula la potencia para evitar picos sostenidos y la electrónica desconecta el equipo ante baja tensión para preservar el arranque. En VIALCAMPO 44 verificamos la unidad, la escotilla y la instalación antes de cotizar.",
      ],
    },
  },
  {
    id: "viesa-xt6",
    slug: "aire-acondicionado-viesa-xt6",
    name: "Aire acondicionado XT6",
    sku: "XT6",
    brand: "VIESA",
    category: "climatizacion",
    categoryLabel: "Climatización de cabina",
    application: "agro-vial",
    applicationLabel: "Maquinaria agrícola y vial",
    summary:
      "Aire acondicionado de 2000 W preparado para cabinas de maquinaria agrícola, vial y equipos de construcción.",
    image: "/assets/site/catalog/viesa-xt6.webp",
    imageAlt: "Tractor equipado con aire acondicionado VIESA XT6 sobre la cabina",
    imageFit: "cover",
    featured: true,
    status: "on-request",
    features: [
      "Diseñado para enfrentar condiciones de trabajo agrícola, obras viales y construcción.",
      "Funciona con el motor apagado mediante tecnología inverter y motor brushless.",
      "Filtros de fácil acceso y tapa removible para simplificar la limpieza y el mantenimiento.",
      "Cinco velocidades y modos Normal, ECO, Turbo y Ventilación.",
      "Protecciones eléctricas y de batería para operar en aplicaciones de alta exigencia.",
    ],
    specifications: [
      { label: "Alimentación", value: "12 V / 24 V" },
      { label: "Capacidad de enfriamiento", value: "2000 W" },
      { label: "Consumo modo Normal", value: "38 A (12 V) / 18 A (24 V)" },
      { label: "Consumo modo Turbo", value: "52 A (12 V) / 32 A (24 V)" },
      { label: "Rango de temperatura", value: "17 °C a 30 °C" },
      { label: "Refrigerante", value: "R134a · 400 g" },
      { label: "Peso", value: "26,5 kg (12 V) / 30,5 kg (24 V)" },
      { label: "Dimensiones", value: "185 × 895 × 845 mm (alto × ancho × profundidad)" },
      { label: "Garantía", value: "1 año" },
    ],
    seo: {
      title: "Aire acondicionado VIESA XT6 para maquinaria en La Plata",
      description:
        "Aire acondicionado VIESA XT6 de 2000 W para maquinaria agrícola y vial. Funciona con el motor apagado. Consultá instalación en La Plata.",
      keywords: [
        "aire acondicionado VIESA XT6",
        "aire acondicionado para tractor",
        "aire acondicionado maquinaria agrícola",
        "climatización maquinaria vial",
        "VIESA XT6 La Plata",
      ],
      heading: "Climatización para jornadas de trabajo en polvo y alta exigencia.",
      paragraphs: [
        "El VIESA XT6 está orientado a maquinaria agrícola, vial y equipos de construcción. Funciona con el motor apagado y entrega 2000 W de capacidad de enfriamiento en versiones de 12 y 24 V.",
        "Los filtros de fácil acceso y la tapa removible simplifican el mantenimiento en entornos con tierra o polvillo. Antes de cotizar, en VIALCAMPO 44 verificamos la cabina, la escotilla, la alimentación y la compatibilidad del montaje.",
      ],
    },
  },
  {
    id: "gestya-ecodrive",
    slug: "gestya-ecodrive",
    name: "Panel Gestya EcoDrive",
    sku: "GESTYA ECODRIVE",
    brand: "Gestya",
    category: "gestion-flota",
    categoryLabel: "Gestión de flota",
    application: "flotas",
    applicationLabel: "Flotas",
    summary: "Interfaz de apoyo para seguimiento y gestión de conducción.",
    image: "/assets/site/catalog/gestya-ecodrive.webp",
    imageAlt: "Panel del sistema Gestya EcoDrive",
    featured: false,
    status: "on-request",
  },
  {
    id: "airtronic-tablero",
    slug: "control-airtronic",
    name: "Control Airtronic",
    sku: "AIRTRONIC",
    brand: "Airtronic",
    category: "climatizacion",
    categoryLabel: "Climatización",
    application: "cabina",
    applicationLabel: "Cabinas",
    summary: "Comando para sistemas de climatización en aplicaciones compatibles.",
    image: "/assets/site/catalog/airtronic-tablero.webp",
    imageAlt: "Control de climatización Airtronic",
    featured: false,
    status: "on-request",
  },
];

export const categories = Array.from(
  new Map(products.map((product) => [product.category, product.categoryLabel])),
).map(([value, label]) => ({ value, label }));

export const applications = Array.from(
  new Map(products.map((product) => [product.application, product.applicationLabel])),
).map(([value, label]) => ({ value, label }));
