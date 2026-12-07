import Link from "next/link";
import { rows } from "@/lib/admin-data";
import type { Post } from "@/lib/types";
import RowActions from "../RowActions";

export default async function PostsList() {
  const list = await rows<Post>("posts", "published_at", false);
  return (
    <>
      <div className="title-row">
        <div><h1 className="page-title">Insights</h1><p className="muted">Articles shown on the Insights page and the home page.</p></div>
        <Link href="/admin/insights/new" className="abtn primary">+ New article</Link>
      </div>
      <div className="table-card">
        <table className="atable">
          <thead><tr><th /><th>Title</th><th>Date</th><th>Status</th><th /></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td className="thumb">{p.cover_url ? <img src={p.cover_url} alt="" /> : null}</td>
                <td><Link href={`/admin/insights/${p.id}`} className="strong-link">{p.title}</Link><div className="muted small">{p.category}</div></td>
                <td className="nowrap">{new Date(p.published_at).toLocaleDateString("en-GB")}</td>
                <td>{p.published ? <span className="badge green">Published</span> : <span className="badge">Draft</span>}</td>
                <td><div className="row-actions"><Link href={`/admin/insights/${p.id}`} className="abtn sm">Edit</Link><RowActions table="posts" id={p.id} back="/admin/insights" move={false} toggleLabel={p.published ? "Unpublish" : "Publish"} /></div></td>
              </tr>
            ))}
            {!list.length ? <tr><td colSpan={5} className="muted center">No articles yet.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
