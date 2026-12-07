import SmartLink from "../SmartLink";

export default function Cta({ d }: { d: Record<string, any> }) {
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="cta-box">
          {d.image ? <img src={d.image} alt="" loading="lazy" /> : null}
          <div>
            {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
            {d.title ? <h2 className="h-lg">{d.title}</h2> : null}
            {d.text ? <p>{d.text}</p> : null}
            <div className="btn-row">
              {d.primaryCta?.label ? <SmartLink href={d.primaryCta.href} className="btn btn-gold">{d.primaryCta.label}</SmartLink> : null}
              {d.secondaryCta?.label ? <SmartLink href={d.secondaryCta.href} className="btn btn-outline">{d.secondaryCta.label}</SmartLink> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
