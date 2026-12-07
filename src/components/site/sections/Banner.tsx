export default function Banner({ d }: { d: Record<string, any> }) {
  return (
    <section className={`banner ${d.height === "lg" ? "lg" : ""}`}>
      {d.image ? <img src={d.image} alt="" loading="lazy" /> : null}
      <div className="container">
        {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
        {d.title ? <h2>{d.title}</h2> : null}
        {d.text ? <p>{d.text}</p> : null}
      </div>
    </section>
  );
}
