"use client";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

function usePerPage() {
  const [pp, setPp] = useState(3);
  useEffect(() => {
    const f = () => setPp(window.innerWidth < 600 ? 1 : window.innerWidth < 860 ? 2 : 3);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return pp;
}

export default function Testimonials({ d }: { d: Record<string, any> }) {
  const items: any[] = d.items ?? [];
  const pp = usePerPage();
  const pages = Math.max(1, Math.ceil(items.length / pp));
  const [page, setPage] = useState(0);
  const cur = Math.min(page, pages - 1);
  if (!items.length) return null;
  const shown = items.slice(cur * pp, cur * pp + pp);
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="section-head">
          {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
          {d.title ? <h2 className="h-lg">{d.title}</h2> : null}
        </div>
        <div className="tgrid">
          {shown.map((t, i) => (
            <div className="tcard fade-in" key={`${cur}-${i}`}>
              <div className="q">&ldquo;</div>
              <div className="stars">{"★".repeat(Math.max(0, Math.min(5, Number(t.rating) || 5)))}</div>
              <p>{t.quote}</p>
              <div className="tperson">
                <div className="avatar">{(t.name || "?").trim().charAt(0).toUpperCase()}</div>
                <div><strong>{t.name}</strong><span>{t.company}</span></div>
              </div>
            </div>
          ))}
        </div>
        {pages > 1 ? (
          <div className="t-nav">
            <button className="round-btn dark" aria-label="Previous" onClick={() => setPage((cur - 1 + pages) % pages)}><Icon name="arrowLeft" /></button>
            <div className="dots">
              {Array.from({ length: pages }).map((_, k) => (
                <button key={k} className={k === cur ? "on" : ""} aria-label={`Page ${k + 1}`} onClick={() => setPage(k)} />
              ))}
            </div>
            <button className="round-btn dark" aria-label="Next" onClick={() => setPage((cur + 1) % pages)}><Icon name="arrowRight" /></button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
