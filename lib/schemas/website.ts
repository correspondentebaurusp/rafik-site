import { openGraphSiteName, siteConfig } from "@/lib/seo";
import { schemaIds } from "./ids";

/**
 * Schema.org WebSite — site institucional com SearchAction (busca interna / blog).
 */
export function buildWebSiteSchema(baseUrl: string) {
  const websiteId = schemaIds.website(baseUrl);
  const orgId = schemaIds.organization(baseUrl);
  const searchActionId = schemaIds.searchAction(baseUrl);
  const entryPointId = schemaIds.entryPointSearch(baseUrl);

  const searchTemplate = `${baseUrl}/blog?q={search_term_string}`;

  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: baseUrl,
    name: siteConfig.siteName,
    alternateName: [openGraphSiteName, "Rafik Advocacia"],
    description: siteConfig.defaultDescription,
    inLanguage: "pt-BR",
    copyrightHolder: { "@id": orgId },
    publisher: { "@id": orgId },
    about: { "@id": schemaIds.legalService(baseUrl) },
    audience: {
      "@type": "Audience",
      audienceType: "Consumidores e empresas com demandas em direito bancário e serviços financeiros",
      geographicArea: {
        "@type": "AdministrativeArea",
        name: "Brasil",
      },
    },
    potentialAction: {
      "@type": "SearchAction",
      "@id": searchActionId,
      name: "Buscar no site",
      target: {
        "@type": "EntryPoint",
        "@id": entryPointId,
        urlTemplate: searchTemplate,
        inLanguage: "pt-BR",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      "query-input": "required name=search_term_string",
    },
  };
}
