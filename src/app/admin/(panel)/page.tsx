import Link from "next/link";
import { adminStatus } from "@/lib/admin-data";
import { db } from "@/lib/supabase";
import SeedForm from "./SeedForm";

async function count(table: string, filter?: [string, any]) {
  let q = db().from(table).select("id", { count: "exact", head: true });
  if (filter) q = q.eq(filter[0], filter[1]);
  const { count } = await q;
  return count ?? 0;
}

export default async function Dashboard() {
  const status = await adminStatus();
  const ready = status.configured && !status.error;
  const stats = ready
    ? await Promise.all([count("pages"), count("products"), count("posts"), count("faqs"), count("enquiries", ["is_read", false])])
    : [0, 0, 0, 0, 0];
  const cards = [
    ["Pages", stats[0], "/admin/pages"], ["Products", stats[1], "/admin/products"], ["Insights", stats[2], "/admin/insights"],
    ["FAQs", stats[3], "/admin/faqs"], ["New enquiries", stats[4], "/admin/enquiries"],
  ] as const;
  return (
    <>
      <h1 className="page-title">Dashboard</h1>
      <p className="muted">Manage everything on your website from here.</p>
      <div className="stat-cards">
        {cards.map(([l, v, h]) => (
          <Link key={l} href={h} className="stat-card"><div className="v">{v}</div><div className="l">{l}</div></Link>
        ))}
      </div>
      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Quick links</h3>
          <ul className="quick">
            <li><Link href="/admin/settings">Change website name, logo, emails, phone numbers and colours</Link></li>
            <li><Link href="/admin/menus">Edit the header menu and footer links</Link></li>
            <li><Link href="/admin/pages">Edit page text, hero, call-to-action and other sections</Link></li>
            <li><Link href="/admin/products">Add or edit products and specifications</Link></li>
            <li><Link href="/admin/insights">Write a new article</Link></li>
            <li><Link href="/admin/enquiries">Read enquiries from the website</Link></li>
          </ul>
        </div>
        {ready ? (
          <div className="card">
            <h3 className="card-title">{status.seeded ? "Reset content" : "Get started"}</h3>
            <SeedForm seeded={status.seeded} />
          </div>
        ) : null}
      </div>
    </>
  );
}
