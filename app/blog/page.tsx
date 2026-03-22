import { pageMetadata, seoRoutes } from "@/lib/seo";

export const metadata = pageMetadata(seoRoutes["/blog"]);

export default function Page() {
  return <div>Blog</div>;
}
