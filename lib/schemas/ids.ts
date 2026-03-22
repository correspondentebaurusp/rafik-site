import { getSiteUrl } from "@/lib/seo";

/**
 * Base canônica do site (sem barra final) para construção de @id absolutos (IRIs).
 */
export function getSchemaBaseUrl(): string {
  return getSiteUrl().replace(/\/$/, "");
}

/** Fragmentos de identidade estáveis para entidades JSON-LD (IRI com #). */
export const schemaIds = {
  organization: (base: string) => `${base}/#organization`,
  legalService: (base: string) => `${base}/#legal-service`,
  person: (base: string) => `${base}/#person`,
  website: (base: string) => `${base}/#website`,
  logo: (base: string) => `${base}/#logo`,
  personImage: (base: string) => `${base}/#person-image`,
  credentialOab: (base: string) => `${base}/#credential-oab`,
  credentialGraduation: (base: string) => `${base}/#credential-graduacao-direito`,
  searchAction: (base: string) => `${base}/#search-action`,
  entryPointSearch: (base: string) => `${base}/#entry-point-search`,
} as const;
