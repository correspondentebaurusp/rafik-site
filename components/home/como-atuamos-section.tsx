const etapas = [
  {
    titulo: "Análise do caso",
    descricao:
      "Levantamento documental e análise técnica do relato frente à instituição financeira e aos contratos bancários, para delimitar fatos, valores e fundamentos iniciais à luz da legislação consumerista aplicável.",
  },
  {
    titulo: "Orientação jurídica",
    descricao:
      "Exposição dos fundamentos em legislação e em jurisprudência dos tribunais superiores, com definição da estratégia jurídica e esclarecimento sobre riscos, prazos e alternativas de conduta.",
  },
  {
    titulo: "Adoção das medidas cabíveis",
    descricao:
      "Implementação da estratégia acordada perante a instituição financeira e órgãos competentes, inclusive medidas judiciais quando forem tecnicamente cabíveis e adequadas ao caso concreto.",
  },
] as const;

export function ComoAtuamosSection() {
  return (
    <section
      className="border-b border-[#1c2836] bg-[#0b1220] px-4 py-16 md:py-20"
      aria-labelledby="como-atuamos-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="como-atuamos-heading"
          className="text-center font-serif text-2xl font-semibold tracking-tight text-[#e8ecf1] md:text-[1.65rem]"
        >
          Como atuamos em casos de direito bancário
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#8b939e]">
          Atuação estruturada para análise técnica do caso, definição da
          estratégia jurídica e adoção das medidas cabíveis.
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#8b939e]">
          O atendimento segue etapas estruturadas:
        </p>

        <ol className="mt-12 flex flex-col gap-10 md:flex-row md:items-start md:gap-0">
          {etapas.map((etapa, index) => (
            <li
              key={etapa.titulo}
              className={`md:min-w-0 md:flex-1 ${
                index > 0
                  ? "md:border-l md:border-[#1c2836] md:pl-8 lg:pl-10"
                  : ""
              }`}
            >
              <p className="text-[11px] font-medium tracking-wide text-[#6b7482]">
                Etapa {index + 1}:
              </p>
              <h3 className="mt-2 font-serif text-lg font-semibold text-[#e8ecf1]">
                {etapa.titulo}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9ca6b3]">
                {etapa.descricao}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
