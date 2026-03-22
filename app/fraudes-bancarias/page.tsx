import { pageMetadata, seoRoutes } from "@/lib/seo";

export const metadata = pageMetadata(seoRoutes["/fraudes-bancarias"]);

export default function Page() {
  return <div>Fraudes Bancárias</div>;
}
