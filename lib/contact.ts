import { whatsAppMeUrl } from "@/lib/seo";

/** Links de WhatsApp alinhados a `officePhoneDigits` / `whatsAppMeUrl` em `lib/seo/config.ts`. */
export function getWhatsAppHref(message?: string): string {
  const text =
    message ??
    "Prezados, gostaria de contato com o escritório.";
  return `${whatsAppMeUrl}?text=${encodeURIComponent(text)}`;
}

/** Mensagem padrão alinhada ao CTA institucional do cabeçalho. */
export const whatsappCtaAvaliarCasoBancario =
  "Prezados, venho por meio desta mensagem solicitar a análise e avaliação do meu caso envolvendo questões bancárias.";
