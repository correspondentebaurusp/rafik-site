import Link from "next/link";
import { advocateProfile, siteConfig } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#1c2836] bg-[#080f18] text-[#a8b0bc]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="space-y-6">
            <div>
              <p className="font-serif text-base font-semibold text-[#e8ecf1]">
                {siteConfig.siteName}
              </p>
            </div>

            <dl className="space-y-4 text-sm leading-relaxed">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a8494]">
                  Advogado
                </dt>
                <dd className="mt-1.5 text-[#d9dee6]">
                  {advocateProfile.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a8494]">
                  Inscrição na OAB
                </dt>
                <dd className="mt-1.5 text-[#d9dee6]">
                  OAB/{advocateProfile.oabSection} nº{" "}
                  {advocateProfile.oabRegistrationNumber}
                </dd>
              </div>
            </dl>
          </div>

          <nav
            className="flex flex-col gap-3 text-sm md:items-end md:text-right"
            aria-label="Rodapé"
          >
            <Link
              href="/politica-de-privacidade"
              className="text-[#b8c0cc] underline-offset-4 transition-colors hover:text-[#e8ecf1] hover:underline"
            >
              Política de privacidade
            </Link>
            <Link
              href="/fale-conosco"
              className="text-[#b8c0cc] underline-offset-4 transition-colors hover:text-[#e8ecf1] hover:underline"
            >
              Fale conosco
            </Link>
          </nav>
        </div>

        <div className="mt-10 max-w-3xl border-t border-[#1c2836] pt-8">
          <p className="text-[12px] leading-[1.75] text-[#8b939e]">
            O presente sítio eletrônico possui caráter meramente informativo e
            educativo, não constituindo, em hipótese alguma, consultoria
            jurídica, parecer técnico ou prestação de serviços advocatícios. A
            análise de caso concreto depende de documentação, fatos específicos e
            contratação formal de serviços jurídicos perante o advogado
            responsável.
          </p>
        </div>
      </div>
    </footer>
  );
}
