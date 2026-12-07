import Link from "next/link";

export default function PageHeader({ d, crumbs }: { d: Record<string, any>; crumbs?: { label: string; href?: string }[] }) {
  return (
    <div className="page-header-wrap">
      <section className="page-header">
        {d.image ? <img src={d.image} alt="" /> : null}
        <div className="container fade-in">
          {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
          {d.title ? <h1>{d.title}</h1> : null}
          {d.text ? <p>{d.text}</p> : null}
          {crumbs?.length ? (
            <div className="breadcrumb">
              <Link href="/">Home</Link>
              {crumbs.map((c, i) => (
                <span key={i}> / {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}</span>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
