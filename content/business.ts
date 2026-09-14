import verifiedBusiness from "@/content/verified-business.json";

function readValue(name: string): string | null {
  const value = process.env[name]?.trim();
  return value || null;
}

function normalizeWhatsapp(value: string | null): string | null {
  if (!value) return null;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 ? digits : null;
}

function safeExternalUrl(value: string | null, allowedHosts?: string[]): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    if (allowedHosts && !allowedHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

const whatsappDigits = normalizeWhatsapp(readValue("VIALCAMPO_WHATSAPP_E164"));

export const business = {
  displayName: verifiedBusiness.displayName,
  whatsappE164: whatsappDigits,
  phoneDisplay: readValue("VIALCAMPO_PHONE_DISPLAY"),
  email: readValue("VIALCAMPO_EMAIL") ?? verifiedBusiness.email,
  addressDisplay: verifiedBusiness.addressDisplay,
  address: readValue("VIALCAMPO_ADDRESS") ?? verifiedBusiness.address,
  locality: readValue("VIALCAMPO_LOCALITY") ?? verifiedBusiness.locality,
  province: verifiedBusiness.province,
  openingHours: readValue("VIALCAMPO_OPENING_HOURS"),
  mapsUrl: safeExternalUrl(
    readValue("VIALCAMPO_MAPS_URL") ?? verifiedBusiness.mapsUrl,
    ["google.com", "goo.gl"],
  ),
  mapsEmbedUrl: safeExternalUrl(
    readValue("VIALCAMPO_MAPS_EMBED_URL") ?? verifiedBusiness.mapsEmbedUrl,
    ["google.com"],
  ),
  siteUrl: safeExternalUrl(readValue("VIALCAMPO_SITE_URL")),
};

export const hasVerifiedContact = Boolean(
  business.whatsappE164 &&
  business.address &&
  business.locality &&
  business.openingHours,
);

export const hasVerifiedLocation = Boolean(
  business.address &&
  business.locality &&
  business.mapsUrl &&
  business.mapsEmbedUrl,
);

export const isPublicationReady = Boolean(
  hasVerifiedContact &&
  business.phoneDisplay &&
  business.email &&
  business.mapsUrl &&
  business.mapsEmbedUrl &&
  business.siteUrl,
);

export function whatsappHref(source: string, detail?: string): string | null {
  if (!business.whatsappE164) return null;
  const message = [
    "Hola, quiero hacer una consulta a VIALCAMPO 44.",
    detail ? `Referencia: ${detail}.` : null,
    `Origen: ${source}.`,
  ]
    .filter(Boolean)
    .join(" ");
  return `https://wa.me/${business.whatsappE164}?text=${encodeURIComponent(message)}`;
}
