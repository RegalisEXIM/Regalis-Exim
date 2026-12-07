"use client";
import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import type { Post } from "@/lib/types";
import SmartLink from "../SmartLink";
import { PostCard } from "./PostCard";

export default function Insights({ d, posts }: { d: Record<string, any>; posts: Post[] }) {
  const [q, setQ] = useState("");
  const limit = Number(d.limit) || 0;
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const f = t ? posts.filter((p) => `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(t)) : posts;
    return limit > 0 ? f.slice(0, limit) : f;
  }, [posts, q, limit]);
  return (
    <section className="section bg-mint">
      <div className="container">
        <div className="insights-top">
          <div className="section-head">
            {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
            {d.title ? <h2 className="h-lg">{d.title}</h2> : null}
            {d.text ? <p className="lead">{d.text}</p> : null}
          </div>
          {d.showSearch ? (
            <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" />
              <button type="submit" aria-label="Search"><Icon name="search" /></button>
            </form>
          ) : null}
        </div>
        {list.length ? (
          <div className="igrid">{list.map((p) => <PostCard key={p.id} p={p} />)}</div>
        ) : (
          <p className="empty">{q ? "No articles match your search." : "Articles will appear here soon."}</p>
        )}
        {d.cta?.label ? (
          <div className="center" style={{ marginTop: 48 }}>
            <SmartLink href={d.cta.href} className="btn btn-dark">{d.cta.label}</SmartLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
