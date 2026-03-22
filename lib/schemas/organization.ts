import { officeEmail, officeTelephone, openGraphSiteName, siteConfig } from "@/lib/seo";
import { schemaIds } from "./ids";
import { officeGeoCoordinates, officePostalAddress } from "./location";

/**
 * Schema.org Organization — escritório de advocacia (entidade jurídica publicadora do site).
 */
export function buildOrganizationSchema(baseUrl: string) {
  const id = schemaIds.organization(baseUrl);
  const logoId = schemaIds.logo(baseUrl);
  const personId = schemaIds.person(baseUrl);

  return {
    "@type": "Organization",
    "@id": id,
    name: siteConfig.siteName,
    alternateName: [openGraphSiteName, "Rafik Advocacia"],
    legalName: siteConfig.siteName,
    description: siteConfig.defaultDescription,
    url: baseUrl,
    logo: { "@id": logoId },
    image: { "@id": logoId },
    telephone: officeTelephone,
    email: officeEmail,
    foundingDate: "2010",
    foundingLocation: {
      "@type": "Place",
      name: "Bauru",
      address: { ...officePostalAddress },
    },
    address: { ...officePostalAddress },
    geo: { ...officeGeoCoordinates },
    areaServed: [
      { "@type": "AdministrativeArea", name: "São Paulo", containedInPlace: { "@type": "Country", name: "Brasil" } },
      { "@type": "Country", name: "Brasil" },
    ],
    knowsAbout: [
      "Direito bancário",
      "Direito do consumidor bancário",
      "Revisão de contratos",
      "Juros abusivos",
      "LGPD e dados financeiros",
    ],
    sameAs: [
      "https://www.linkedin.com/company/rafik-advocacia",
      "https://www.instagram.com/rafikadvocacia",
      "https://www.oabsp.org.br/",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: officeTelephone,
        email: officeEmail,
        availableLanguage: ["Portuguese", "pt-BR"],
        areaServed: "BR",
      },
      {
        "@type": "ContactPoint",
        contactType: "legal",
        telephone: officeTelephone,
        email: officeEmail,
        availableLanguage: ["Portuguese", "pt-BR"],
      },
    ],
    brand: {
      "@type": "Brand",
      name: openGraphSiteName,
      logo: { "@id": logoId },
    },
    founder: { "@id": personId },
    employee: [{ "@id": personId }],
  };
}

/**
 * ImageObject do logotipo referenciado pela Organization (mesmo @id que em `ids`).
 */
export function buildOrganizationLogoImageObject(baseUrl: string) {
  return {
    "@type": "ImageObject",
    "@id": schemaIds.logo(baseUrl),
    url: `${baseUrl}/logo.png`,
    contentUrl: `${baseUrl}/logo.png`,
    caption: `${siteConfig.siteName} — logotipo`,
    inLanguage: "pt-BR",
    width: { "@type": "QuantitativeValue", value: 512, unitText: "px" },
    height: { "@type": "QuantitativeValue", value: 512, unitText: "px" },
    license: `${baseUrl}/politica-de-privacidade`,
    copyrightHolder: { "@id": schemaIds.organization(baseUrl) },
  };
}
