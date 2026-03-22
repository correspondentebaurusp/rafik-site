import { getSchemaBaseUrl } from "./ids";
import { buildLegalServiceSchema } from "./legal-service";
import {
  buildOrganizationLogoImageObject,
  buildOrganizationSchema,
} from "./organization";
import {
  buildCredentialGraduationLaw,
  buildCredentialOab,
  buildPersonImageObject,
  buildPersonSchema,
} from "./person";
import { buildWebSiteSchema } from "./website";

/**
 * Grafo JSON-LD único (@context + @graph) com todas as entidades e @id resolvíveis.
 * Ordem: imagens e credenciais primeiro; entidades principais; WebSite por último.
 */
export function buildStructuredDataGraph() {
  const baseUrl = getSchemaBaseUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationLogoImageObject(baseUrl),
      buildCredentialOab(baseUrl),
      buildCredentialGraduationLaw(baseUrl),
      buildPersonImageObject(baseUrl),
      buildOrganizationSchema(baseUrl),
      buildPersonSchema(baseUrl),
      buildLegalServiceSchema(baseUrl),
      buildWebSiteSchema(baseUrl),
    ],
  };
}
