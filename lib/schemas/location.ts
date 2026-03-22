/**
 * Dados de localização compartilhados (Bauru–SP) para Organization, LegalService e Person.
 * Ajuste endereço e contatos quando o conteúdo definitivo estiver disponível.
 */
export const officeGeoCoordinates = {
  "@type": "GeoCoordinates" as const,
  latitude: -22.3246,
  longitude: -49.0871,
};

export const officePostalAddress = {
  "@type": "PostalAddress" as const,
  streetAddress: "Av. Paulista, 1000 — sala 00",
  addressLocality: "Bauru",
  addressRegion: "SP",
  postalCode: "17010-000",
  addressCountry: "BR",
};

export const areaServedBauru = {
  "@type": "City" as const,
  "@id": "https://www.wikidata.org/wiki/Q330175",
  name: "Bauru",
  containedInPlace: {
    "@type": "State" as const,
    "@id": "https://www.wikidata.org/wiki/Q175",
    name: "São Paulo",
    containedInPlace: {
      "@type": "Country" as const,
      name: "Brasil",
      sameAs: "https://www.wikidata.org/Q155",
    },
  },
};
