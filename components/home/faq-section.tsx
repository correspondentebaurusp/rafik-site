import { homeFaqEntries } from "@/lib/content/home-faq";

export function FaqSection() {
  return (
    <section
      className="border-b border-[#1c2836] bg-[#0d1520] px-4 py-16 md:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="faq-heading"
          className="text-center font-serif text-2xl font-semibold tracking-tight text-[#e8ecf1] md:text-[1.65rem]"
        >
          Perguntas frequentes sobre problemas bancários
        </h2>

        <div className="mt-12 flex flex-col gap-10 border-t border-[#1c2836] pt-10">
          {homeFaqEntries.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="border-b border-[#1c2836] pb-10 last:border-b-0 last:pb-0"
            >
              <h3 className="font-serif text-lg font-semibold leading-snug text-[#e8ecf1]">
                {item.pergunta}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9ca6b3]">
                {item.resposta}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
