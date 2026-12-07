import Icon from "@/components/Icon";
import Markdown from "../Markdown";
import SmartLink from "../SmartLink";
import { bgClass } from "./common";

function SeedImage({ src, id }: { src: string; id: string }) {
  // Two halves of a stylised seed, scaled to the box with objectBoundingBox
  return (
    <div className="shape-seed">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <clipPath id={`${id}-a`} clipPathUnits="objectBoundingBox">
            <path d="M0.47,0.02 C0.74,-0.02 0.97,0.12 0.95,0.36 C0.93,0.55 0.70,0.56 0.58,0.64 C0.46,0.72 0.52,0.87 0.33,0.89 C0.10,0.91 -0.02,0.68 0.04,0.45 C0.09,0.25 0.26,0.06 0.47,0.02 Z" />
          </clipPath>
          <clipPath id={`${id}-b`} clipPathUnits="objectBoundingBox">
            <path d="M0.82,0.30 C0.97,0.40 1.01,0.60 0.94,0.76 C0.86,0.93 0.66,1.0 0.46,0.99 C0.36,0.985 0.36,0.93 0.45,0.89 C0.6,0.82 0.74,0.80 0.80,0.66 C0.86,0.53 0.76,0.42 0.82,0.30 Z" />
          </clipPath>
        </defs>
      </svg>
      <img src={src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", clipPath: `url(#${id}-a)` }} />
      <img src={src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", clipPath: `url(#${id}-b)`, filter: "brightness(1.08)" }} />
    </div>
  );
}

export default function About({ d, id }: { d: Record<string, any>; id: string }) {
  const shape = d.imageShape || "rounded";
  return (
    <section className={`section ${bgClass(d.background)}`}>
      <div className={`container about-grid ${d.reverse ? "reverse" : ""}`}>
        <div className="about-media">
          {d.image ? (
            shape === "seed" ? <SeedImage src={d.image} id={`seed-${id}`} /> : <div className={`shape-${shape}`}><img src={d.image} alt={d.title || ""} /></div>
          ) : null}
          {d.badgeText ? <div className="round-badge"><div><Icon name="seed" />{d.badgeText}</div></div> : null}
        </div>
        <div className="about-content">
          {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
          {d.title ? <h2 className="h-lg">{d.title}</h2> : null}
          <Markdown>{d.text}</Markdown>
          {d.bullets?.length ? (
            <ul className="check-list">
              {d.bullets.map((b: any, i: number) => (
                <li key={i}><Icon name="check" />{b.text}</li>
              ))}
            </ul>
          ) : null}
          {d.buttons?.length ? (
            <div className="btn-row">
              {d.buttons.map((b: any, i: number) => (
                <SmartLink key={i} href={b.href} className={`btn ${b.style === "gold" ? "btn-gold" : b.style === "outline" ? "btn-outline-dark" : "btn-dark"}`}>{b.label}</SmartLink>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
