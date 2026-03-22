import {
  AreasDeAtuacao,
  ComoAtuamosSection,
  FaqSection,
  HomeHero,
} from "@/components/home";
import { JsonLd } from "@/components/json-ld";
import { buildHomeFaqPageJsonLd } from "@/lib/schemas";
import { pageMetadata, seoRoutes } from "@/lib/seo";

export const metadata = pageMetadata(seoRoutes["/"]);

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <JsonLd data={buildHomeFaqPageJsonLd()} />
      <HomeHero />
      <AreasDeAtuacao />
      <ComoAtuamosSection />
      <FaqSection />
    </div>
  );
}
