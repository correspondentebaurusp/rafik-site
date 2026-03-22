import type { Metadata } from "next";
import { blogPostMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return blogPostMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <div>Post do blog: {slug}</div>;
}
