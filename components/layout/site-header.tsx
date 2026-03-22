import Link from "next/link";
import { siteConfig } from "@/lib/seo";
import { getWhatsAppHref, whatsappCtaAvaliarCasoBancario } from "@/lib/contact";
import { mainNavLinks } from "./navigation";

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

export function SiteHeader() {
  const whatsappHref = getWhatsAppHref(whatsappCtaAvaliarCasoBancario);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1c2836] bg-[#0b1220]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:flex-nowrap sm:gap-6">
        <Link
          href="/"
          className="order-1 shrink-0 font-serif text-lg font-semibold tracking-tight text-[#f0f2f4]"
        >
          {siteConfig.siteName}
        </Link>

        <nav
          className="order-3 flex w-full basis-full justify-center gap-x-8 gap-y-2 text-sm sm:order-2 sm:w-auto sm:basis-auto sm:flex-1"
          aria-label="Principal"
        >
          {mainNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[#b8c0cc] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="order-2 sm:order-3 sm:shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#3d4f63] bg-[#121d2c] px-3.5 py-2 text-[13px] font-medium leading-snug text-[#e8ecf1] transition-colors hover:border-[#556a82] hover:bg-[#162536]"
            aria-label="Avaliar caso bancário pelo WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 opacity-90" />
            Avaliar meu caso bancário
          </a>
        </div>
      </div>
    </header>
  );
}
