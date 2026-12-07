import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaForm from "@/components/admin/SchemaForm";
import { PAGE_FIELDS } from "@/lib/admin-schemas";
import { row } from "@/lib/admin-data";
import { SECTION_TYPES } from "@/lib/fields";
import { db } from "@/lib/supabase";
import type { Page, Section } from "@/lib/types";
import { addSection, savePage, sectionCommand } from "../../../actions";
import ConfirmButton from "../../ConfirmButton";

function summary(s: Section) {
  const d = s.data || {};
  return [d.title, d.titleAccent, d.titleEnd].filter(Boolean).join(" ") || d.eyebrow || (d.items?.map?.((x: any) => x.text).filter(Boolean).slice(0, 4).join(" · ")) || "";
}

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = await row<Page>("pages", id);
  if (!page) notFound();
  const { data } = await db().from("sections").select("*").eq("page_id", id).order("position");
  const sections = (data ?? []) as Section[];
  const isHome = page.slug === "";
  const Cmd = ({ sid, cmd, children, cls = "icon-btn", title, confirmMsg }: { sid: string; cmd: string; children: React.ReactNode; cls?: string; title?: string; confirmMsg?: string }) => (
    <form action={sectionCommand}>
      <input type="hidden" name="id" value={sid} /><input type="hidden" name="cmd" value={cmd} />
      {confirmMsg ? <ConfirmButton className={cls} message={confirmMsg}>{children}</ConfirmButton> : <button className={cls} title={title}>{children}</button>}
    </form>
  );
  return (
    <>
      <div className="crumb"><Link href="/admin/pages">Pages</Link> / {page.title}</div>
      <div className="title-row">
        <h1 className="page-title">{page.title}</h1>
        <a className="abtn ghost" href={`/${page.slug}`} target="_blank" rel="noreferrer">View page ↗</a>
      </div>

      <h2 className="sub-title">Sections</h2>
      <p className="muted">Sections appear on the page in this order. Use the arrows to reorder, the eye to hide or show.</p>
      <div className="sections-list">
        {sections.map((s, i) => (
          <div className={`section-row ${s.visible ? "" : "hidden-row"}`} key={s.id}>
            <div className="num">{i + 1}</div>
            <Link href={`/admin/pages/${id}/sections/${s.id}`} className="sinfo">
              <strong>{s.label || SECTION_TYPES[s.type]?.label || s.type}</strong>
              <span className="muted small">{summary(s)}</span>
            </Link>
            <div className="row-actions">
              {!s.visible ? <span className="badge">Hidden</span> : null}
              <Cmd sid={s.id} cmd="up" title="Move up">↑</Cmd>
              <Cmd sid={s.id} cmd="down" title="Move down">↓</Cmd>
              <Cmd sid={s.id} cmd="toggle" title={s.visible ? "Hide" : "Show"}>{s.visible ? "👁" : "◌"}</Cmd>
              <Cmd sid={s.id} cmd="duplicate" title="Duplicate">⧉</Cmd>
              <Link href={`/admin/pages/${id}/sections/${s.id}`} className="abtn sm">Edit</Link>
              <Cmd sid={s.id} cmd="delete" cls="abtn sm ghost danger" confirmMsg="Delete this section?">Delete</Cmd>
            </div>
          </div>
        ))}
        {!sections.length ? <p className="muted">This page has no sections yet.</p> : null}
      </div>

      <form action={addSection} className="card add-section">
        <input type="hidden" name="page_id" value={id} />
        <h3 className="card-title">Add a section</h3>
        <div className="type-grid">
          {Object.entries(SECTION_TYPES).map(([k, t]) => (
            <label key={k} className="type-opt">
              <input type="radio" name="type" value={k} required />
              <span><strong>{t.label}</strong><small>{t.description}</small></span>
            </label>
          ))}
        </div>
        <button className="abtn primary">Add section</button>
      </form>

      <h2 className="sub-title">Page details</h2>
      <SchemaForm
        fields={isHome ? PAGE_FIELDS.filter((f) => f.name !== "slug") : PAGE_FIELDS}
        initial={{ title: page.title, slug: page.slug, meta_title: page.meta_title ?? "", meta_description: page.meta_description ?? "", published: page.published }}
        hidden={{ id: page.id, isHome: isHome ? "1" : "0" }}
        action={savePage}
        submitLabel="Save page details"
      />
    </>
  );
}
