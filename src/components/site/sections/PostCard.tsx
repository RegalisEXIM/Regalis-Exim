import Link from "next/link";
import type { Post } from "@/lib/types";

export const fmtDate = (s: string) => new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function PostCard({ p }: { p: Post }) {
  return (
    <Link href={`/insights/${p.slug}`} className="icard">
      <div className="icard-img">
        {p.cover_url ? <img src={p.cover_url} alt="" loading="lazy" /> : null}
        <span className="ttl">{p.category || "Insights"}</span>
      </div>
      <div className="icard-body">
        <div className="date">{fmtDate(p.published_at)}</div>
        <h3>{p.title}</h3>
        {p.excerpt ? <p>{p.excerpt}</p> : null}
      </div>
    </Link>
  );
}
