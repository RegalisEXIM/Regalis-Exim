export default function Marquee({ d, afterHero }: { d: Record<string, any>; afterHero?: boolean }) {
  const items: string[] = (d.items ?? []).map((x: any) => x.text).filter(Boolean);
  if (!items.length) return null;
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee-wrap">
      <div className={`marquee ${afterHero ? "" : "standalone"}`} aria-label={items.join(", ")}>
        <div className="marquee-track" aria-hidden="true">
          {loop.map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}
