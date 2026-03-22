import { advocateProfile, officeEmail, officeTelephone } from "@/lib/seo";
import { schemaIds } from "./ids";
import { officeGeoCoordinates, officePostalAddress } from "./location";

/**
 * Credenciais profissionais e acadêmicas como nós separados no @graph (referenciados por @id).
 */
export function buildCredentialOab(baseUrl: string) {
  return {
    "@type": "EducationalOccupationalCredential",
    "@id": schemaIds.credentialOab(baseUrl),
    name: "Inscrição na Ordem dos Advogados do Brasil (OAB)",
    alternateName: "OAB",
    credentialCategory: "Licença profissional — Advocacia",
    description:
      "Credencial profissional para exercício da advocacia no Brasil, regulada pela OAB, conforme Lei nº 8.906/1994 (Estatuto da Advocacia e da OAB).",
    recognizedBy: {
      "@type": "Organization",
      "@id": "https://www.oab.org.br/#organization",
      name: "Ordem dos Advogados do Brasil",
      url: "https://www.oab.org.br/",
      sameAs: ["https://www.wikidata.org/Q3356317"],
    },
    validIn: {
      "@type": "AdministrativeArea",
      name: "Brasil",
    },
    competencyRequired: "Aprovação no Exame de Ordem Unificado e registro na OAB",
    identifier: `${advocateProfile.oabSection} ${advocateProfile.oabRegistrationNumber}`,
    dateIssued: "2010-01-01",
    educationalLevel: "Pós-graduação não obrigatória para inscrição; exame de ordem obrigatório",
    credentialSubject: { "@id": schemaIds.person(baseUrl) },
  };
}

export function buildCredentialGraduationLaw(baseUrl: string) {
  return {
    "@type": "EducationalOccupationalCredential",
    "@id": schemaIds.credentialGraduation(baseUrl),
    name: "Bacharel em Direito",
    alternateName: "Graduação em Ciências Jurídicas",
    credentialCategory: "Diploma de graduação — Direito",
    description:
      "Graduação em Direito habilitante para inscrição no Exame de Ordem e exercício da advocacia, em conformidade com diretrizes nacionais de ensino jurídico.",
    educationalLevel: "Bacharelado",
    recognizedBy: {
      "@type": "EducationalOrganization",
      name: "Instituição de ensino superior (Brasil)",
      addressCountry: "BR",
    },
    credentialSubject: { "@id": schemaIds.person(baseUrl) },
  };
}

/**
 * Schema.org Person — advogado responsável, ligado ao LegalService e à Organization via @id.
 */
export function buildPersonSchema(baseUrl: string) {
  const personId = schemaIds.person(baseUrl);
  const orgId = schemaIds.organization(baseUrl);
  const legalServiceId = schemaIds.legalService(baseUrl);

  return {
    "@type": "Person",
    "@id": personId,
    name: advocateProfile.fullName,
    givenName: advocateProfile.givenName,
    familyName: advocateProfile.familyName,
    alternateName: [
      advocateProfile.fullName,
      `Dr. ${advocateProfile.fullName}`,
    ],
    honorificPrefix: "Dr.",
    jobTitle: "Advogado",
    hasOccupation: {
      "@type": "Occupation",
      name: "Advogado",
      alternateName: ["Advogado — direito bancário e consumidor"],
      occupationalCategory: "Profissional do direito — advocacia",
      occupationLocation: { "@id": legalServiceId },
      responsibilities: [
        "Consultoria jurídica",
        "Representação judicial e extrajudicial",
        "Revisão de contratos bancários",
      ],
      skills: "Direito bancário, direito do consumidor, LGPD, contencioso civil",
    },
    description:
      "Advogado atuante em direito bancário, revisão contratual, defesa do consumidor financeiro e proteção de dados, com atendimento em Bauru e região.",
    url: `${baseUrl}/sobre-o-advogado`,
    image: { "@id": schemaIds.personImage(baseUrl) },
    email: officeEmail,
    telephone: officeTelephone,
    nationality: {
      "@type": "Country",
      name: "Brasil",
    },
    address: { ...officePostalAddress },
    homeLocation: {
      "@type": "Place",
      name: "Bauru",
      geo: { ...officeGeoCoordinates },
      address: { ...officePostalAddress },
    },
    worksFor: { "@id": orgId },
    memberOf: [
      { "@id": orgId },
      {
        "@type": "Organization",
        "@id": "https://www.oabsp.org.br/#organization",
        name: "OAB São Paulo",
        parentOrganization: { "@id": "https://www.oab.org.br/#organization" },
      },
    ],
    knowsAbout: [
      "Direito bancário",
      "Contratos bancários",
      "Empréstimo consignado",
      "Juros abusivos e spread",
      "Cartão consignado",
      "LGPD",
      "Defesa do consumidor",
    ],
    sameAs: [
      "https://www.linkedin.com/in/rafik-advogado",
      "https://www.oabsp.org.br/",
    ],
    hasCredential: [
      { "@id": schemaIds.credentialOab(baseUrl) },
      { "@id": schemaIds.credentialGraduation(baseUrl) },
    ],
  };
}

export function buildPersonImageObject(baseUrl: string) {
  return {
    "@type": "ImageObject",
    "@id": schemaIds.personImage(baseUrl),
    url: `${baseUrl}/advogado.jpg`,
    contentUrl: `${baseUrl}/advogado.jpg`,
    caption: "Retrato profissional do advogado",
    representativeOfPage: `${baseUrl}/sobre-o-advogado`,
    copyrightHolder: { "@id": schemaIds.organization(baseUrl) },
  };
}
