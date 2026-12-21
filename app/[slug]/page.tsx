import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "@/lib/pages";
import { PageHero } from "@/components/blocks/PageHero";
import { Blocks } from "@/components/blocks/Blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) return {};
  return {
    title: p.meta.title,
    description: p.meta.description,
    alternates: { canonical: `/${slug}/` },
    openGraph: { title: p.meta.title, description: p.meta.description, images: p.meta.image ? [p.meta.image] : undefined },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) notFound();
  return (
    <>
      <PageHero hero={p.hero} />
      <Blocks blocks={p.blocks} />
    </>
  );
}
