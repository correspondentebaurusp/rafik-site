/**
 * URL canônica de produção — fallback quando NEXT_PUBLIC_SITE_URL não está definida
 * fora de desenvolvimento (nunca localhost em build/produção).
 */
const PRODUCTION_SITE_URL = "https://rafikadvocacia.com.br";

/**
 * Base do site para metadataBase, canônicos e JSON-LD.
 * - NEXT_PUBLIC_SITE_URL, se definida (barra final removida).
 * - Sem variável em desenvolvimento: http://localhost:3000
 * - Sem variável em produção/build: PRODUCTION_SITE_URL
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }
  return PRODUCTION_SITE_URL;
}

export const siteConfig = {
  siteName: "Rafik Advogados",
  defaultTitle: "Rafik Advogados",
  defaultDescription:
    "Escritório de advocacia em Bauru, São Paulo. Atuação em direito bancário e serviços jurídicos.",
} as const;

/**
 * Dados institucionais do advogado (rodapé e menções formais).
 * Valores padrão abaixo; opcionalmente sobrescreva com NEXT_PUBLIC_ADVOCATE_*.
 */
export const advocateProfile = {
  /** Nome civil completo, conforme registro na OAB */
  fullName:
    process.env.NEXT_PUBLIC_ADVOCATE_FULL_NAME ?? "Faissal Rafik Saab",
  /** Primeiro nome (Schema.org Person / JSON-LD) */
  givenName:
    process.env.NEXT_PUBLIC_ADVOCATE_GIVEN_NAME ?? "Faissal",
  /** Sobrenome (Schema.org Person / JSON-LD) */
  familyName:
    process.env.NEXT_PUBLIC_ADVOCATE_FAMILY_NAME ?? "Saab",
  /** Seção (UF) da OAB, ex.: SP */
  oabSection: process.env.NEXT_PUBLIC_OAB_SECTION ?? "SP",
  /** Número de registro (formatação livre, ex.: 123.456 ou 123456) */
  oabRegistrationNumber:
    process.env.NEXT_PUBLIC_OAB_REGISTRATION_NUMBER ?? "233165",
} as const;

/**
 * Telefone do escritório — somente dígitos (E.164 sem +), ex.: `https://wa.me/${officePhoneDigits}`.
 */
export const officePhoneDigits =
  process.env.NEXT_PUBLIC_OFFICE_PHONE_DIGITS?.replace(/\D/g, "") ||
  "5514991713113";

/** E.164 com + (JSON-LD, tel:). */
export const officeTelephone =
  process.env.NEXT_PUBLIC_OFFICE_TELEPHONE ?? `+${officePhoneDigits}`;

/** URL base WhatsApp (ex.: https://wa.me/5514991713113). */
export const whatsAppMeUrl = `https://wa.me/${officePhoneDigits}`;

/** E-mail institucional do escritório (schemas, JSON-LD, contato). */
export const officeEmail = "contato@rafikadvocacia.com.br" as const;

/** Open Graph / marca exibida em redes sociais (pode diferir do nome interno do site). */
export const openGraphSiteName = "Rafik Advocacia" as const;

/** Meta tags GEO (layout global) — usar `geoHeadMeta` no `<head>` do layout raiz. */
export const geoMeta = {
  "geo.region": "BR-SP",
  "geo.placename": "Bauru",
  "geo.position": "-22.3246;-49.0871",
  ICBM: "-22.3246, -49.0871",
} as const;

/** Pares name/content para `<meta>` GEO no `<head>` (fonte única com `geoMeta`). */
export const geoHeadMeta = [
  { name: "geo.region" as const, content: geoMeta["geo.region"] },
  { name: "geo.placename" as const, content: geoMeta["geo.placename"] },
  { name: "geo.position" as const, content: geoMeta["geo.position"] },
  { name: "ICBM" as const, content: geoMeta.ICBM },
] as const;
