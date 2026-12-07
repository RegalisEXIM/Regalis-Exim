import { bgClass } from "./common";

export default function Stats({ d }: { d: Record<string, any> }) {
  return (
    <section className={`section tight ${bgClass(d.background || "mint")}`}>
      <div className="container">
        <div className="section-head" style={{ marginBottom: 40 }}>
          {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
          {d.title ? <h2 className="h-lg">{d.title}</h2> : null}
        </div>
        <div className="stats-grid">
          {(d.items ?? []).map((s: any, i: number) => (
            <div className="stat" key={i}>
              <div className="v">{s.value}</div>
              <div className="l">{s.label}</div>
              {s.text ? <div className="t">{s.text}</div> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
