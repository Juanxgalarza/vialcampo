import verifiedBusiness from "../content/verified-business.json" with { type: "json" };

const required = [
  { name: "VIALCAMPO_WHATSAPP_E164", value: process.env.VIALCAMPO_WHATSAPP_E164 ?? verifiedBusiness.whatsappE164 },
  { name: "VIALCAMPO_PHONE_DISPLAY", value: process.env.VIALCAMPO_PHONE_DISPLAY ?? verifiedBusiness.phoneDisplay },
  { name: "VIALCAMPO_EMAIL", value: process.env.VIALCAMPO_EMAIL ?? verifiedBusiness.email },
  { name: "VIALCAMPO_ADDRESS", value: process.env.VIALCAMPO_ADDRESS ?? verifiedBusiness.address },
  { name: "VIALCAMPO_LOCALITY", value: process.env.VIALCAMPO_LOCALITY ?? verifiedBusiness.locality },
  { name: "VIALCAMPO_OPENING_HOURS", value: process.env.VIALCAMPO_OPENING_HOURS ?? verifiedBusiness.openingHours },
  { name: "VIALCAMPO_MAPS_URL", value: process.env.VIALCAMPO_MAPS_URL ?? verifiedBusiness.mapsUrl },
  { name: "VIALCAMPO_MAPS_EMBED_URL", value: process.env.VIALCAMPO_MAPS_EMBED_URL ?? verifiedBusiness.mapsEmbedUrl },
  { name: "VIALCAMPO_SITE_URL", value: process.env.VIALCAMPO_SITE_URL ?? verifiedBusiness.siteUrl },
];

const missing = required.filter((item) => !item.value?.trim());

if (missing.length) {
  console.error("Contenido pendiente para publicación:");
  for (const item of missing) console.error(`- ${item.name}`);
  process.exit(1);
}

console.log("CONTENT_OK: datos mínimos de publicación configurados");
