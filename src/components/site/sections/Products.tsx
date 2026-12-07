import Icon from "@/components/Icon";
import type { Product } from "@/lib/types";
import SmartLink from "../SmartLink";
import { SectionHead } from "./common";
import Link from "next/link";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/products/${p.slug}`} className="pcard">
      <div className="pcard-img">
        {p.image_url ? <img src={p.image_url} alt={p.name} loading="lazy" /> : null}
        {p.badge ? <span className="pbadge">{p.badge}</span> : null}
      </div>
      <div className="pcard-body">
        {p.category ? <div className="pcard-cat">{p.category}</div> : null}
        <h3>{p.name}</h3>
        {p.summary ? <p>{p.summary}</p> : null}
        {p.highlights?.length ? (
          <div className="mini-specs">
            {p.highlights.slice(0, 3).map((h, i) => (
              <div key={i}>{h.label}<strong>{h.value}</strong></div>
            ))}
          </div>
        ) : null}
        <span className="more-link">View specifications <Icon name="arrowRight" /></span>
      </div>
    </Link>
  );
}

export function ProductDetail({ p, headingLevel = "h2", showMore = true }: { p: Product; headingLevel?: "h1" | "h2"; showMore?: boolean }) {
  const H = headingLevel;
  return (
    <article className="pdetail" id={p.slug}>
      <div className="pdetail-img">
        {p.image_url ? <img src={p.image_url} alt={p.name} loading="lazy" /> : null}
        {p.badge ? <span className="pbadge">{p.badge}</span> : null}
      </div>
      <div>
        {p.category ? <div className="eyebrow">{p.category}</div> : null}
        <H>{p.name}</H>
        <div className="pills">
          {p.badge ? <span className="pill gold">{p.badge}</span> : null}
          {p.subtitle ? <span className="pill">{p.subtitle}</span> : null}
        </div>
        {p.summary ? <p style={{ color: "var(--muted)" }}>{p.summary}</p> : null}
        {p.specs?.length ? (
          <>
            <div className="spec-title">Product specifications</div>
            <table className="spec-table">
              <tbody>
                {p.specs.map((s, i) => (
                  <tr key={i}><th>{s.label}</th><td>{s.value}</td></tr>
                ))}
              </tbody>
            </table>
          </>
        ) : null}
        <div className="btn-row">
          <Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-gold">Request a Quote</Link>
          {showMore ? <Link href={`/products/${p.slug}`} className="btn btn-outline-dark">Full details</Link> : null}
        </div>
      </div>
    </article>
  );
}

export default function Products({ d, products }: { d: Record<string, any>; products: Product[] }) {
  const limit = Number(d.limit) || 0;
  const list = limit > 0 ? products.slice(0, limit) : products;
  return (
    <section className="section bg-white">
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        {d.layout === "detailed" ? (
          list.map((p) => <ProductDetail key={p.id} p={p} />)
        ) : (
          <div className="pgrid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        )}
        {!list.length ? <p className="empty">Products will appear here soon.</p> : null}
        {d.cta?.label ? (
          <div className="center" style={{ marginTop: 48 }}>
            <SmartLink href={d.cta.href} className="btn btn-dark">{d.cta.label}</SmartLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
