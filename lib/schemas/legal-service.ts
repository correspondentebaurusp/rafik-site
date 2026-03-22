import {
  officeEmail,
  officeTelephone,
  openGraphSiteName,
  siteConfig,
} from "@/lib/seo";
import { schemaIds } from "./ids";
import { areaServedBauru, officeGeoCoordinates, officePostalAddress } from "./location";

/**
 * Schema.org LegalService — serviço jurídico ofertado pelo escritório, vinculado à Person e Organization.
 */
export function buildLegalServiceSchema(baseUrl: string) {
  const id = schemaIds.legalService(baseUrl);
  const orgId = schemaIds.organization(baseUrl);
  const personId = schemaIds.person(baseUrl);

  return {
    "@type": "LegalService",
    "@id": id,
    name: `${siteConfig.siteName} — Serviços jurídicos`,
    alternateName: [openGraphSiteName, "Consultoria e contencioso jurídico"],
    description:
      "Assessoria e representação jurídica em direito bancário e correlatos: revisão de contratos, juros abusivos, empréstimo e cartão consignado, fraudes bancárias, proteção de dados financeiros e defesa do consumidor.",
    url: baseUrl,
    sameAs: [
      "https://www.linkedin.com/company/rafik-advocacia",
      "https://www.instagram.com/rafikadvocacia",
    ],
    provider: { "@id": orgId },
    parentOrganization: { "@id": orgId },
    founder: { "@id": personId },
    employee: [{ "@id": personId }],
    attorney: [{ "@id": personId }],
    image: { "@id": schemaIds.logo(baseUrl) },
    logo: { "@id": schemaIds.logo(baseUrl) },
    telephone: officeTelephone,
    email: officeEmail,
    address: { ...officePostalAddress },
    geo: { ...officeGeoCoordinates },
    areaServed: [
      areaServedBauru,
      {
        "@type": "AdministrativeArea",
        name: "Estado de São Paulo",
        containedInPlace: { "@type": "Country", name: "Brasil" },
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
    paymentAccepted: "Cash, Credit Card, Bank Transfer, PIX",
    currenciesAccepted: "BRL",
    knowsAbout: [
      "Direito bancário",
      "Revisão de contratos bancários",
      "Juros e encargos abusivos",
      "Empréstimo consignado",
      "Cartão consignado RMC e RCC",
      "Fraudes bancárias",
      "Proteção de dados e LGPD",
    ],
    serviceType: [
      "Advocacia civil",
      "Direito bancário",
      "Direito do consumidor",
      "Consultoria jurídica",
      "Contencioso judicial e administrativo",
    ],
    availableChannel: [
      {
        "@type": "ServiceChannel",
        serviceUrl: baseUrl,
        servicePhone: officeTelephone,
        availableLanguage: "pt-BR",
      },
      {
        "@type": "ServiceChannel",
        serviceUrl: `${baseUrl}/fale-conosco`,
        serviceSmsNumber: officeTelephone,
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "legal",
        telephone: officeTelephone,
        email: officeEmail,
        availableLanguage: "pt-BR",
        areaServed: "BR",
      },
    ],
    termsOfService: `${baseUrl}/politica-de-privacidade`,
    slogan: "Atuação técnica em direito bancário e defesa do consumidor financeiro.",
  };
}
