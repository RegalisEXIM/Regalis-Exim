import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaForm from "@/components/admin/SchemaForm";
import { POST_FIELDS } from "@/lib/admin-schemas";
import { row } from "@/lib/admin-data";
import type { Post } from "@/lib/types";
import { savePost } from "../../../actions";

export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  const { id } = await params;
  const { created } = await searchParams;
  const isNew = id === "new";
  const p = isNew ? null : await row<Post>("posts", id);
  if (!isNew && !p) notFound();
  const initial = p
    ? { ...p, published_at: p.published_at.slice(0, 10) }
    : { title: "", slug: "", category: "", author: "Regalis Exim", excerpt: "", cover_url: "", content: "", published_at: new Date().toISOString().slice(0, 10), published: true };
  return (
    <>
      <div className="crumb"><Link href="/admin/insights">Insights</Link> / {isNew ? "New" : p!.title}</div>
      <div className="title-row">
        <h1 className="page-title">{isNew ? "New article" : p!.title}</h1>
        {p ? <a className="abtn ghost" href={`/insights/${p.slug}`} target="_blank" rel="noreferrer">View ↗</a> : null}
      </div>
      {created ? <div className="alert-a ok">Article created.</div> : null}
      <SchemaForm fields={POST_FIELDS} initial={initial} hidden={p ? { id: p.id } : undefined} action={savePost} submitLabel={isNew ? "Create article" : "Save article"} />
    </>
  );
}
