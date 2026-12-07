"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
import type { Faq as FaqT } from "@/lib/types";
import ReactMarkdown from "react-markdown";
import { SectionHead } from "./common";

function Item({ f, open, onToggle }: { f: FaqT; open: boolean; onToggle: () => void }) {
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-q" aria-expanded={open} onClick={onToggle}>
        {f.question}
        <span className="pm"><Icon name="plus" width={16} height={16} /></span>
      </button>
      <div className="faq-a"><div><div className="md"><ReactMarkdown>{f.answer}</ReactMarkdown></div></div></div>
    </div>
  );
}

export default function Faq({ d, faqs }: { d: Record<string, any>; faqs: FaqT[] }) {
  const cat = (d.category || "").trim().toLowerCase();
  let list = cat ? faqs.filter((f) => (f.category || "").toLowerCase() === cat) : faqs;
  const limit = Number(d.limit) || 0;
  if (limit > 0) list = list.slice(0, limit);
  const [open, setOpen] = useState<string | null>(list[0]?.id ?? null);
  const groups: [string, FaqT[]][] = [];
  if (d.groupByCategory) {
    for (const f of list) {
      const k = f.category || "General";
      const g = groups.find((x) => x[0] === k);
      g ? g[1].push(f) : groups.push([k, [f]]);
    }
  } else groups.push(["", list]);
  return (
    <section className="section bg-white">
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        <div className="faq-wrap">
          {groups.map(([name, items]) => (
            <div className="faq-group" key={name || "all"}>
              {name ? <h3>{name}</h3> : null}
              {items.map((f) => (
                <Item key={f.id} f={f} open={open === f.id} onToggle={() => setOpen(open === f.id ? null : f.id)} />
              ))}
            </div>
          ))}
          {!list.length ? <p className="empty">Questions will appear here soon.</p> : null}
        </div>
      </div>
    </section>
  );
}
