import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/site/Markdown";
import Cta from "@/components/site/sections/Cta";
import { ProductCard, ProductDetail } from "@/components/site/sections/Products";
import { getPageBySlug, getProduct, getProducts } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return p ? { title: p.name, description: p.summary || undefined, openGraph: { images: p.image_url ? [p.image_url] : undefined } } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const others = (await getProducts()).filter((x) => x.id !== p.id);
  const productsPage = await getPageBySlug("products");
  const cta = productsPage?.sections.find((s) => s.type === "cta");
  return (
    <>
      <section className="section bg-mint" style={{ paddingTop: 50 }}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/products">Products</Link> / <span>{p.name}</span>
          </nav>
          <ProductDetail p={p} headingLevel="h1" showMore={false} />
          {p.description ? (
            <div className="pdetail" style={{ display: "block" }}>
              <div className="spec-title" style={{ marginBottom: 14 }}>About this grade</div>
              <Markdown>{p.description}</Markdown>
            </div>
          ) : null}
        </div>
      </section>
      {others.length ? (
        <section className="section bg-white">
          <div className="container">
            <div className="section-head center"><div className="eyebrow">More products</div><h2 className="h-lg">You May Also Need</h2></div>
            <div className="pgrid">{others.map((o) => <ProductCard key={o.id} p={o} />)}</div>
          </div>
        </section>
      ) : null}
      {cta ? <Cta d={cta.data} /> : null}
    </>
  );
}
