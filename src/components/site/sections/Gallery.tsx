import { SectionHead } from "./common";

export default function Gallery({ d }: { d: Record<string, any> }) {
  const imgs: any[] = (d.images ?? []).filter((x: any) => x.image);
  return (
    <section className="section bg-white">
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        <div className="gallery">
          {imgs.map((g, i) => (
            <figure key={i}>
              <img src={g.image} alt={g.caption || ""} loading="lazy" />
              {g.caption ? <figcaption>{g.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
