import Icon from "@/components/Icon";
import type { Product } from "@/lib/types";
import SmartLink from "../SmartLink";
import { SectionHead } from "./common";
import Link from "next/link";

/** Picks a line icon for a highlight from its label (Purity, Cleaning, Packing...). */
function highlightIcon(label = "") {
  const l = label.toLowerCase();
  if (l.includes("purity") || l.includes("grade") || l.includes("quality")) return "diamond";
  if (l.includes("clean") || l.includes("sort") || l.includes("process")) return "gear";
  if (l.includes("pack") || l.includes("bag")) return "box";
  if (l.includes("ship") || l.includes("port")) return "ship";
  if (l.includes("origin")) return "pin";
  return "seed";
}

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
              <div key={i}>
                <Icon name={highlightIcon(h.label)} strokeWidth={1.2} />
                <span>{h.label}</span>
                <strong>{h.value}</strong>
              </div>
            ))}
          </div>
        ) : null}
        <span className="more-link"><Icon name="arrowCircle" strokeWidth={1.3} /><span>View specifications</span></span>
      </div>
      <svg className="pcard-swoosh" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="pcardGold" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#b38b45" stopOpacity="0" />
            <stop offset=".45" stopColor="#c9a95c" />
            <stop offset="1" stopColor="#e2c98c" />
          </linearGradient>
        </defs>
        <path d="M200 6C168 58 112 104 30 120H200Z" fill="url(#pcardGold)" />
        <path d="M200 30C172 72 130 106 78 120H200Z" fill="var(--green)" />
      </svg>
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

const SEEDS_LEFT = [
  { x: 6, y: 42, r: -35, s: 40 }, { x: 10, y: 50, r: 20, s: 36 }, { x: 3, y: 58, r: -55, s: 34 },
  { x: 14, y: 54, r: 70, s: 38 }, { x: 18, y: 47, r: -25, s: 30 }, { x: 11, y: 64, r: 30, s: 32 }, { x: 16, y: 36, r: 55, s: 28 },
];
const SEEDS_RIGHT = [
  { x: 86, y: 40, r: -40, s: 32 }, { x: 89, y: 52, r: 15, s: 40 }, { x: 85, y: 58, r: -15, s: 36 },
  { x: 92, y: 60, r: 60, s: 40 }, { x: 94, y: 66, r: 35, s: 34 }, { x: 96, y: 70, r: 10, s: 36 }, { x: 91, y: 68, r: 75, s: 30 },
];

export default function Products({ d, products }: { d: Record<string, any>; products: Product[] }) {
  const limit = Number(d.limit) || 0;
  const list = limit > 0 ? products.slice(0, limit) : products;
  const cards = d.layout !== "detailed";
  const decor = cards && d.decor !== false;
  const seed = d.decorImage || "/images/cumin-seed.webp";
  return (
    <section className={`section ${cards ? "products-showcase" : "bg-white"}`}>
      {decor ? (
        <div className="pshow-decor" aria-hidden="true">
          {[...SEEDS_LEFT, ...SEEDS_RIGHT].map((s, i) => (
            <img key={i} className="pshow-seed" src={seed} alt="" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, transform: `rotate(${s.r}deg)` }} />
          ))}
        </div>
      ) : null}
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        {!cards ? (
          list.map((p) => <ProductDetail key={p.id} p={p} />)
        ) : (
          <div className="pgrid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        )}
        {!list.length ? <p className="empty">Products will appear here soon.</p> : null}
        {d.cta?.label ? (
          <div className={cards ? "pshow-cta" : "center"} style={cards ? undefined : { marginTop: 48 }}>
            <SmartLink href={d.cta.href} className="btn btn-dark">{d.cta.label}{cards ? <Icon name="arrowRight" /> : null}</SmartLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
