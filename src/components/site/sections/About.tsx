import Icon from "@/components/Icon";
import Markdown from "../Markdown";
import SmartLink from "../SmartLink";
import { bgClass } from "./common";
import { LEAF_MASK } from "./leafShape";

function SeedImage({ src }: { src: string }) {
  return (
    <div className="shape-seed">
      <img src={src} alt="" style={{ maskImage: LEAF_MASK, WebkitMaskImage: LEAF_MASK }} />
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
            shape === "seed" ? <SeedImage src={d.image} /> : <div className={`shape-${shape}`}><img src={d.image} alt={d.title || ""} /></div>
          ) : null}
          {d.badgeText ? <div className="round-badge"><div>{d.badgeImage ? <img src={d.badgeImage} alt="" /> : <Icon name="seed" />}{d.badgeText}</div></div> : null}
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
