import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaForm from "@/components/admin/SchemaForm";
import { row } from "@/lib/admin-data";
import { SECTION_TYPES, type Field } from "@/lib/fields";
import type { Page, Section } from "@/lib/types";
import { saveSection } from "../../../../../actions";

export default async function EditSection({ params }: { params: Promise<{ id: string; sid: string }> }) {
  const { id, sid } = await params;
  const [page, section] = await Promise.all([row<Page>("pages", id), row<Section>("sections", sid)]);
  if (!page || !section || section.page_id !== page.id) notFound();
  const def = SECTION_TYPES[section.type];
  if (!def) notFound();
  const fields: Field[] = def.fields;
  return (
    <>
      <div className="crumb"><Link href="/admin/pages">Pages</Link> / <Link href={`/admin/pages/${id}`}>{page.title}</Link> / {def.label}</div>
      <div className="title-row">
        <div>
          <h1 className="page-title">{def.label}</h1>
          <p className="muted">{def.description}</p>
        </div>
        <a className="abtn ghost" href={`/${page.slug}`} target="_blank" rel="noreferrer">View page ↗</a>
      </div>
      {section.type === "products" ? <div className="alert-a info">Products themselves are edited under <Link href="/admin/products">Products</Link>.</div> : null}
      {section.type === "insights" ? <div className="alert-a info">Articles are edited under <Link href="/admin/insights">Insights</Link>.</div> : null}
      {section.type === "faq" ? <div className="alert-a info">Questions are edited under <Link href="/admin/faqs">FAQs</Link>.</div> : null}
      {section.type === "contact" ? <div className="alert-a info">Email, phone and address come from <Link href="/admin/settings">Site settings</Link>. Submissions appear under <Link href="/admin/enquiries">Enquiries</Link>.</div> : null}
      <SchemaForm fields={fields} initial={{ ...def.defaults, ...section.data }} hidden={{ id: section.id }} action={saveSection} />
    </>
  );
}
