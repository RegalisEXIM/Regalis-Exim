"use client";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import SmartLink from "../SmartLink";

export default function Hero({ d }: { d: Record<string, any> }) {
  const cards: any[] = d.cards ?? [];
  const [i, setI] = useState(0);
  const n = cards.length;
  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => clearInterval(t);
  }, [n]);
  const card = cards[i];
  return (
    <div className="hero-wrap">
      <section className="hero">
        {d.backgroundImage ? <img className="hero-bg" src={d.backgroundImage} alt="" /> : null}
        <div className="container hero-inner">
          <div className="fade-in">
            {d.eyebrow ? <div className="eyebrow line">{d.eyebrow}</div> : null}
            <h1 className="h-xl">
              {d.title} {d.titleAccent ? <span className="accent">{d.titleAccent}</span> : null}
              {d.titleEnd ? <><br />{d.titleEnd}</> : null}
            </h1>
            {d.subtitle ? <div className="hero-sub">{d.subtitle}</div> : null}
            {d.text ? <p className="hero-text">{d.text}</p> : null}
            <div className="btn-row">
              {d.primaryCta?.label ? <SmartLink href={d.primaryCta.href} className="btn btn-gold">{d.primaryCta.label}</SmartLink> : null}
              {d.secondaryCta?.label ? <SmartLink href={d.secondaryCta.href} className="btn btn-outline">{d.secondaryCta.label}</SmartLink> : null}
            </div>
            {d.facts?.length ? (
              <div className="hero-facts">
                {d.facts.map((f: any, k: number) => (
                  <div key={k}><strong>{f.value}</strong><span>{f.label}</span></div>
                ))}
              </div>
            ) : null}
          </div>
          {card ? (
            <div className="hero-card-wrap">
            {d.decorImage ? <img className="hero-seed hero-seed-back" src={d.decorImage} alt="" aria-hidden="true" /> : null}
            {d.decorImage ? <img className="hero-seed hero-seed-front" src={d.decorImage} alt="" aria-hidden="true" /> : null}
            <div className="hero-card fade-in" key={i}>
              {card.eyebrow ? <div className="eyebrow">{card.eyebrow}</div> : null}
              <h3>{card.title}</h3>
              {card.subtitle ? <div className="card-sub">{card.subtitle}</div> : null}
              {card.text ? <p>{card.text}</p> : null}
              {card.tags ? (
                <div className="tags">
                  {String(card.tags).split(",").map((t: string) => t.trim()).filter(Boolean).map((t: string) => <span className="tag" key={t}>{t}</span>)}
                </div>
              ) : null}
              {card.cta?.label ? (
                <SmartLink href={card.cta.href} className="btn btn-white btn-sm">
                  {card.cta.label} <Icon name="arrowRight" />
                </SmartLink>
              ) : null}
              {n > 1 ? (
                <div className="slider-nav">
                  <button className="round-btn" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}><Icon name="arrowLeft" /></button>
                  <div className="slider-line"><i style={{ width: `${((i + 1) / n) * 100}%` }} /></div>
                  <span className="slider-count">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
                  <button className="round-btn" aria-label="Next" onClick={() => setI((i + 1) % n)}><Icon name="arrowRight" /></button>
                </div>
              ) : null}
            </div>
            </div>
          ) : null}
        </div>
        {d.showScroll ? <div className="scroll-ind">SCROLL<i /></div> : null}
      </section>
    </div>
  );
}
