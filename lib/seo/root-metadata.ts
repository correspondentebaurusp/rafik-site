import type { Metadata } from "next";
import { getSiteUrl, openGraphSiteName, siteConfig } from "./config";

/**
 * Metadata do layout raiz: base URL, OG/Twitter globais e canonical padrão.
 * Tags GEO ficam em `geoHeadMeta` + `<head>` no layout (evita duplicar com `metadata.other`).
 */
export function buildRootMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const metadataBase = new URL(siteUrl);
  const defaultCanonical = new URL("/", metadataBase).toString();

  return {
    metadataBase,
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: openGraphSiteName,
      url: defaultCanonical,
      title: siteConfig.defaultTitle,
      description: siteConfig.defaultDescription,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.defaultTitle,
      description: siteConfig.defaultDescription,
      images: ["/og-image.jpg"],
    },
  };
}
