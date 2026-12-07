import Link from "next/link";
import { rows } from "@/lib/admin-data";
import type { Page } from "@/lib/types";
import { deletePage, movePage } from "../../actions";
import ConfirmButton from "../ConfirmButton";

export default async function PagesList({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const pages = await rows<Page>("pages");
  const sections = await rows("sections");
  const { error } = await searchParams;
  return (
    <>
      <div className="title-row">
        <div>
          <h1 className="page-title">Pages & sections</h1>
          <p className="muted">Each page is built from sections (hero, text, cards, call to action...). Open a page to edit its sections.</p>
        </div>
        <Link href="/admin/pages/new" className="abtn primary">+ New page</Link>
      </div>
      {error === "home" ? <div className="alert-a err">The home page can't be deleted. You can edit or hide its sections instead.</div> : null}
      <div className="table-card">
        <table className="atable">
          <thead><tr><th>Page</th><th>Address</th><th>Sections</th><th>Status</th><th /></tr></thead>
          <tbody>
            {pages.map((p) => (
              <tr key={p.id}>
                <td><Link href={`/admin/pages/${p.id}`} className="strong-link">{p.title}</Link></td>
                <td><a href={`/${p.slug}`} target="_blank" rel="noreferrer" className="muted">/{p.slug}</a></td>
                <td>{sections.filter((s) => s.page_id === p.id).length}</td>
                <td>{p.published ? <span className="badge green">Published</span> : <span className="badge">Hidden</span>}</td>
                <td>
                  <div className="row-actions">
                    <form action={movePage}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="dir" value="-1" /><button className="icon-btn" title="Move up">↑</button></form>
                    <form action={movePage}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="dir" value="1" /><button className="icon-btn" title="Move down">↓</button></form>
                    <Link href={`/admin/pages/${p.id}`} className="abtn sm">Edit</Link>
                    {p.slug !== "" ? (
                      <form action={deletePage}><input type="hidden" name="id" value={p.id} /><ConfirmButton className="abtn sm ghost danger" message={`Delete the page "${p.title}" and all its sections?`}>Delete</ConfirmButton></form>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
            {!pages.length ? <tr><td colSpan={5} className="muted center">No pages yet.</td></tr> : null}
          </tbody>
        </table>
      </div>
      <p className="muted small">Tip: after creating a page, add it to a menu under <Link href="/admin/menus">Menus</Link> so visitors can find it.</p>
    </>
  );
}
