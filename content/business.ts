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

function resolveSiteUrl(): string | null {
  const configuredUrl = safeExternalUrl(readValue("VIALCAMPO_SITE_URL"));
  if (configuredUrl) return configuredUrl.replace(/\/$/, "");

  const verifiedUrl = safeExternalUrl(verifiedBusiness.siteUrl);
  if (verifiedUrl) return verifiedUrl.replace(/\/$/, "");

  const vercelProductionHost = readValue("VERCEL_PROJECT_PRODUCTION_URL");
  if (!vercelProductionHost) return null;
  return safeExternalUrl(`https://${vercelProductionHost}`)?.replace(/\/$/, "") ?? null;
}

const whatsappDigits = normalizeWhatsapp(
  readValue("VIALCAMPO_WHATSAPP_E164") ?? verifiedBusiness.whatsappE164,
);

export const business = {
  displayName: verifiedBusiness.displayName,
  whatsappE164: whatsappDigits,
  phoneDisplay: readValue("VIALCAMPO_PHONE_DISPLAY") ?? verifiedBusiness.phoneDisplay,
  email: readValue("VIALCAMPO_EMAIL") ?? verifiedBusiness.email,
  addressDisplay: verifiedBusiness.addressDisplay,
  address: readValue("VIALCAMPO_ADDRESS") ?? verifiedBusiness.address,
  postalCode: verifiedBusiness.postalCode,
  locality: readValue("VIALCAMPO_LOCALITY") ?? verifiedBusiness.locality,
  province: verifiedBusiness.province,
  latitude: verifiedBusiness.latitude,
  longitude: verifiedBusiness.longitude,
  openingHours: readValue("VIALCAMPO_OPENING_HOURS") ?? verifiedBusiness.openingHours,
  mapsUrl: safeExternalUrl(
    readValue("VIALCAMPO_MAPS_URL") ?? verifiedBusiness.mapsUrl,
    ["google.com", "goo.gl"],
  ),
  mapsEmbedUrl: safeExternalUrl(
    readValue("VIALCAMPO_MAPS_EMBED_URL") ?? verifiedBusiness.mapsEmbedUrl,
    ["google.com"],
  ),
  siteUrl: resolveSiteUrl(),
  googleSiteVerification: readValue("GOOGLE_SITE_VERIFICATION"),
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

export const isIndexableDeployment = Boolean(
  isPublicationReady &&
  process.env.VERCEL_ENV !== "preview" &&
  process.env.VERCEL_ENV !== "development",
);

const defaultContactMessage = "Hola, vengo del sitio web, quiero hacer una consulta.";

function contactMessage(topic?: string): string {
  return topic
    ? `${defaultContactMessage} Me interesa consultar por ${topic}.`
    : defaultContactMessage;
}

export function whatsappHref(topic?: string): string | null {
  if (!business.whatsappE164) return null;
  return `https://wa.me/${business.whatsappE164}?text=${encodeURIComponent(contactMessage(topic))}`;
}

export function emailHref(topic?: string): string | null {
  if (!business.email) return null;
  const subject = topic
    ? `Consulta por ${topic} - VIALCAMPO 44`
    : "Consulta desde el sitio web - VIALCAMPO 44";
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(contactMessage(topic))}`;
}
