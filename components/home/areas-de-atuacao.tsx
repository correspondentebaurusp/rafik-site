import Link from "next/link";

const areas = [
  {
    href: "/fraudes-bancarias",
    title: "Fraudes Bancárias",
    description:
      "Defesa em casos de operações fraudulentas, golpes (inclusive PIX e cartão), desvio de valores e responsabilidade civil e consumerista da instituição financeira.",
  },
  {
    href: "/emprestimo-consignado",
    title: "Empréstimo Consignado",
    description:
      "Análise de contratos com desconto em folha, margem consignável, refinanciamento, portabilidade e cobranças incompatíveis com o pactuado.",
  },
  {
    href: "/cartao-consignado-rmc-rcc",
    title: "Cartão Consignado (RMC/RCC)",
    description:
      "Questões envolvendo cartão vinculado a benefício previdenciário, margem consignável e produtos RMC/RCC, inclusive tarifas e rotativo.",
  },
  {
    href: "/juros-abusivos",
    title: "Juros Abusivos",
    description:
      "Revisão de taxas de juros, CET, spread, comissões e encargos que configurem onerosidade excessiva ou cláusula abusiva em contrato bancário.",
  },
  {
    href: "/revisao-contratos-bancarios",
    title: "Revisão de Contratos Bancários",
    description:
      "Identificação de cláusulas abusivas e de adesão em descompasso com o CDC e jurisprudência (incluindo súmulas aplicáveis às relações de consumo bancárias).",
  },
  {
    href: "/uso-indevido-dados-financeiros",
    title: "Uso Indevido de Dados Financeiros",
    description:
      "Proteção do titular perante tratamento irregular de dados sensíveis, vazamentos, compartilhamento sem base legal e LGPD no contexto de crédito e cadastros.",
  },
] as const;

const linkFocusClass =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a6d82]";

export function AreasDeAtuacao() {
  return (
    <section
      className="border-b border-[#1c2836] bg-[#0d1520] px-4 py-16 md:py-20"
      aria-labelledby="areas-atuacao-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="areas-atuacao-heading"
          className="text-center font-serif text-2xl font-semibold tracking-tight text-[#e8ecf1] md:text-[1.65rem]"
        >
          Áreas de atuação em direito bancário
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#8b939e]">
          Atuação voltada à responsabilização de instituições financeiras e à
          defesa do consumidor em relações bancárias.
        </p>

        <ul className="mt-12 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((item) => (
            <li key={item.href}>
              <article
                className="group flex h-full flex-col border border-[#1c2836] bg-[#0b1220] p-6 transition-colors duration-200 hover:border-[#3d4f63] hover:bg-[#101a28]"
              >
                <h3 className="font-serif text-lg font-semibold text-[#e8ecf1]">
                  <Link
                    href={item.href}
                    className={`text-inherit transition-colors hover:text-[#f0f4f8] ${linkFocusClass}`}
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#9ca6b3]">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className={`mt-4 text-xs font-medium tracking-wide text-[#7a8796] transition-colors group-hover:text-[#a8b4c2] hover:text-[#a8b4c2] ${linkFocusClass}`}
                >
                  Ver detalhes do serviço →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
