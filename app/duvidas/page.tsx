import { pageMetadata, seoRoutes } from "@/lib/seo";

export const metadata = pageMetadata(seoRoutes["/duvidas"]);

export default function Page() {
  return <div>Dúvidas</div>;
}
