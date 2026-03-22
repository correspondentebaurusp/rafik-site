import Link from "next/link";
import { getWhatsAppHref, whatsappCtaAvaliarCasoBancario } from "@/lib/contact";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function HomeHero() {
  const whatsappHref = getWhatsAppHref(whatsappCtaAvaliarCasoBancario);

  return (
    <section
      className="border-b border-[#1c2836] bg-[#0b1220] px-4 py-16 text-center md:py-24"
      aria-labelledby="home-hero-heading"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7a8494]">
          ESCRITÓRIO DE DIREITO BANCÁRIO | BAURU-SP
        </p>

        <h1
          id="home-hero-heading"
          className="mt-6 font-serif text-[1.65rem] font-semibold leading-snug text-[#f0f2f4] sm:text-3xl md:text-[2rem] md:leading-tight"
        >
          Empréstimo não autorizado, descontos indevidos ou fraude bancária?
          Saiba quando o banco é responsável.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#b8c0cc] md:text-lg">
          Atuação jurídica voltada à responsabilização de instituições
          financeiras em casos de fraudes bancárias, empréstimos não
          autorizados, juros abusivos e revisão de contratos.
        </p>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-[#9ca6b3]">
          Mais de 20 anos de experiência e atuação em mais de 2.000 casos.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full min-w-[240px] items-center justify-center gap-2 border border-[#3d4f63] bg-[#121d2c] px-5 py-3 text-sm font-medium text-[#e8ecf1] transition-colors hover:border-[#556a82] hover:bg-[#162536] sm:w-auto"
            aria-label="Avaliar caso bancário pelo WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 opacity-90" />
            Avaliar meu caso bancário
          </a>
          <Link
            href="/como-atuamos"
            className="inline-flex w-full min-w-[240px] items-center justify-center border border-[#3d4f63] bg-transparent px-5 py-3 text-sm font-medium text-[#c5ccd6] transition-colors hover:border-[#556a82] hover:bg-[#121d2c] sm:w-auto"
          >
            Como atuamos
          </Link>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#6b7482]">
          Atendimento sigiloso. Análise técnica individualizada do caso.
        </p>
      </div>
    </section>
  );
}
