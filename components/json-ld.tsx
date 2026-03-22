type JsonLdProps = {
  /** Objeto JSON-LD (ex.: grafo com @context e @graph). */
  data: Record<string, unknown>;
};

/**
 * Injeta um bloco `application/ld+json` no documento (uso típico: `<head>` do layout raiz).
 * Mantém uma única serialização estável para consumo por buscadores e assistentes.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}
