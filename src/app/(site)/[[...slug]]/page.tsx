import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionRenderer from "@/components/site/SectionRenderer";
import { getPageBySlug } from "@/lib/data";

type Props = { params: Promise<{ slug?: string[] }> };

const toSlug = (parts?: string[]) => (parts ?? []).map(decodeURIComponent).join("/");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const res = await getPageBySlug(toSlug(slug));
  if (!res) return {};
  const { page } = res;
  if (!page.slug) return { title: page.meta_title ? { absolute: page.meta_title } : undefined, description: page.meta_description || undefined };
  return {
    title: page.meta_title ? { absolute: page.meta_title } : page.title,
    description: page.meta_description || undefined,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const res = await getPageBySlug(toSlug(slug));
  if (!res) notFound();
  return <SectionRenderer sections={res.sections} pageTitle={res.page.slug ? res.page.title : undefined} />;
}
