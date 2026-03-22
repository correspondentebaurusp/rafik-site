import type { Metadata } from "next";

export type PageSeoInput = {
  title: string;
  description: string;
  /** Caminho da rota, ex.: `/` ou `/blog/artigo` */
  pathname: string;
};

/**
 * Metadata padrão por página: título, descrição e URL canônica (relativa ao `metadataBase` do layout raiz).
 */
export function pageMetadata(input: PageSeoInput): Metadata {
  const pathname = input.pathname.startsWith("/")
    ? input.pathname
    : `/${input.pathname}`;

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: pathname,
    },
  };
}

/** Post do blog — título e descrição derivados do slug até existir CMS/conteúdo. */
export function blogPostMetadata(slug: string): Metadata {
  const pathname = `/blog/${slug}`;
  return pageMetadata({
    title: `Artigo: ${slug}`,
    description: `Artigo do blog: ${slug}.`,
    pathname,
  });
}
