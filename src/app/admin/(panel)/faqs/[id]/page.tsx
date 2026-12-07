import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaForm from "@/components/admin/SchemaForm";
import { FAQ_FIELDS } from "@/lib/admin-schemas";
import { row } from "@/lib/admin-data";
import type { Faq } from "@/lib/types";
import { saveFaq } from "../../../actions";

export default async function EditFaq({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const f = isNew ? null : await row<Faq>("faqs", id);
  if (!isNew && !f) notFound();
  return (
    <>
      <div className="crumb"><Link href="/admin/faqs">FAQs</Link> / {isNew ? "New" : "Edit"}</div>
      <h1 className="page-title">{isNew ? "New question" : "Edit question"}</h1>
      <SchemaForm fields={FAQ_FIELDS} initial={f ? { ...f } : { question: "", answer: "", category: "", visible: true }} hidden={f ? { id: f.id } : undefined} action={saveFaq} submitLabel={isNew ? "Create question" : "Save question"} />
    </>
  );
}
