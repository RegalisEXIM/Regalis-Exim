import Link from "next/link";
import { rows } from "@/lib/admin-data";
import type { Faq } from "@/lib/types";
import RowActions from "../RowActions";

export default async function FaqList() {
  const list = await rows<Faq>("faqs");
  return (
    <>
      <div className="title-row">
        <div><h1 className="page-title">FAQs</h1><p className="muted">Questions are grouped by category on the FAQs page. The Shipping Calculator page shows the &ldquo;Shipping&rdquo; category.</p></div>
        <Link href="/admin/faqs/new" className="abtn primary">+ New question</Link>
      </div>
      <div className="table-card">
        <table className="atable">
          <thead><tr><th>Question</th><th>Category</th><th>Status</th><th /></tr></thead>
          <tbody>
            {list.map((f) => (
              <tr key={f.id}>
                <td><Link href={`/admin/faqs/${f.id}`} className="strong-link">{f.question}</Link></td>
                <td>{f.category}</td>
                <td>{f.visible ? <span className="badge green">Visible</span> : <span className="badge">Hidden</span>}</td>
                <td><div className="row-actions"><Link href={`/admin/faqs/${f.id}`} className="abtn sm">Edit</Link><RowActions table="faqs" id={f.id} back="/admin/faqs" toggleLabel={f.visible ? "Hide" : "Show"} /></div></td>
              </tr>
            ))}
            {!list.length ? <tr><td colSpan={4} className="muted center">No questions yet.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
