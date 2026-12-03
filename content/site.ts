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
  featured: boolean;
  status: "on-request";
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
