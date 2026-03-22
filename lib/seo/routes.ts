import type { PageSeoInput } from "./metadata";

/**
 * Definições de SEO por rota (título e descrição únicos).
 * Importe em cada `page.tsx` com `pageMetadata(seoRoutes['/caminho'])`.
 */
export const seoRoutes: Record<string, PageSeoInput> = {
  "/": {
    title: "Início | Rafik Advogados",
    description:
      "Página inicial. Escritório de advocacia em Bauru–SP, atuação em direito bancário.",
    pathname: "/",
  },
  "/atuacao-direito-bancario": {
    title: "Atuação em Direito Bancário | Rafik Advogados",
    description:
      "Informações sobre atuação jurídica em direito bancário e relações com instituições financeiras.",
    pathname: "/atuacao-direito-bancario",
  },
  "/fraudes-bancarias": {
    title: "Fraudes Bancárias | Rafik Advogados",
    description:
      "Orientações e atuação jurídica relacionadas a fraudes bancárias e operações financeiras.",
    pathname: "/fraudes-bancarias",
  },
  "/emprestimo-consignado": {
    title: "Empréstimo Consignado | Rafik Advogados",
    description:
      "Página sobre empréstimo consignado: revisão de contratos e defesa do consumidor.",
    pathname: "/emprestimo-consignado",
  },
  "/cartao-consignado-rmc-rcc": {
    title: "Cartão Consignado RMC e RCC | Rafik Advogados",
    description:
      "Conteúdo sobre cartão consignado RMC e RCC e aspectos jurídicos aplicáveis.",
    pathname: "/cartao-consignado-rmc-rcc",
  },
  "/juros-abusivos": {
    title: "Juros Abusivos | Rafik Advogados",
    description:
      "Informações sobre cobrança de juros abusivos em contratos bancários e revisão judicial.",
    pathname: "/juros-abusivos",
  },
  "/revisao-contratos-bancarios": {
    title: "Revisão de Contratos Bancários | Rafik Advogados",
    description:
      "Revisão de contratos bancários, cláusulas abusivas e adequação à legislação consumerista.",
    pathname: "/revisao-contratos-bancarios",
  },
  "/uso-indevido-dados-financeiros": {
    title: "Uso Indevido de Dados Financeiros | Rafik Advogados",
    description:
      "Tratamento de uso indevido de dados financeiros e proteção do titular dos dados.",
    pathname: "/uso-indevido-dados-financeiros",
  },
  "/como-atuamos": {
    title: "Como Atuamos | Rafik Advogados",
    description:
      "Metodologia de trabalho do escritório e etapas do atendimento jurídico.",
    pathname: "/como-atuamos",
  },
  "/sobre-o-advogado": {
    title: "Sobre o Advogado | Rafik Advogados",
    description:
      "Perfil profissional, formação e experiência do advogado responsável pelo escritório.",
    pathname: "/sobre-o-advogado",
  },
  "/duvidas": {
    title: "Dúvidas Frequentes | Rafik Advogados",
    description:
      "Respostas a dúvidas frequentes sobre serviços jurídicos e atendimento.",
    pathname: "/duvidas",
  },
  "/fale-conosco": {
    title: "Fale Conosco | Rafik Advogados",
    description:
      "Canais de contato com o escritório em Bauru–SP para consultas e informações.",
    pathname: "/fale-conosco",
  },
  "/diretorios-juridicos": {
    title: "Diretórios Jurídicos | Rafik Advogados",
    description:
      "Presença em diretórios jurídicos e referências institucionais do escritório.",
    pathname: "/diretorios-juridicos",
  },
  "/politica-de-privacidade": {
    title: "Política de Privacidade | Rafik Advogados",
    description:
      "Política de privacidade, tratamento de dados pessoais e cookies conforme LGPD.",
    pathname: "/politica-de-privacidade",
  },
  "/area-do-cliente": {
    title: "Área do Cliente | Rafik Advogados",
    description:
      "Acesso à área restrita para clientes do escritório.",
    pathname: "/area-do-cliente",
  },
  "/blog": {
    title: "Blog | Rafik Advogados",
    description:
      "Artigos e notícias jurídicas sobre direito bancário e temas correlatos.",
    pathname: "/blog",
  },
};
