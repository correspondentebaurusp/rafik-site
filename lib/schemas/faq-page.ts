import { homeFaqEntries } from "@/lib/content/home-faq";

/**
 * FAQPage (Schema.org) com o mesmo texto exibido na Home — derivado de `homeFaqEntries`.
 */
export function buildHomeFaqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqEntries.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.resposta,
      },
    })),
  };
}
