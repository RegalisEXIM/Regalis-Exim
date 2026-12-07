import Icon from "@/components/Icon";
import SmartLink from "../SmartLink";
import { SectionHead } from "./common";

export default function Features({ d }: { d: Record<string, any> }) {
  const theme = d.theme || "dark";
  const cols = d.columns || "4";
  const items: any[] = d.items ?? [];
  const cards = (
    <div className={`cards cols-${d.image ? "2" : cols}`}>
      {items.map((it, i) => {
        const inner = (
          <>
            {theme === "numbered" ? <span className="num">{String(i + 1).padStart(2, "0")}</span> : null}
            {it.iconImage ? (
              <div className="ico ico-img"><img src={it.iconImage} alt="" /></div>
            ) : (
              <div className="ico"><Icon name={it.icon} strokeWidth={1.2} /></div>
            )}
            <h3>{it.title}</h3>
            {it.text ? <p>{it.text}</p> : null}
          </>
        );
        return it.href ? (
          <SmartLink key={i} href={it.href} className="fcard">{inner}</SmartLink>
        ) : (
          <div key={i} className="fcard">{inner}</div>
        );
      })}
    </div>
  );
  return (
    <section className={`section theme-${theme} ${theme === "dark" ? "bg-dark" : theme === "numbered" ? "bg-mint" : "bg-white"}`}>
      <div className="container">
        {d.image ? (
          <div className="features-split">
            <div className="features-img"><img src={d.image} alt="" /></div>
            <div>
              <div className="section-head" style={{ marginBottom: 36 }}>
                {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
                {d.title ? <h2 className="h-lg">{d.title}</h2> : null}
                {d.text ? <p className="lead">{d.text}</p> : null}
              </div>
              {cards}
            </div>
          </div>
        ) : (
          <>
            <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
            {cards}
          </>
        )}
      </div>
    </section>
  );
}
