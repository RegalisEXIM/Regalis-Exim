import SchemaForm from "@/components/admin/SchemaForm";
import { PAGE_FIELDS } from "@/lib/admin-schemas";
import { savePage } from "../../../actions";

export default function NewPage() {
  return (
    <>
      <h1 className="page-title">New page</h1>
      <p className="muted">Starts with a page header, a text block and a call to action. You can add, remove and reorder sections afterwards.</p>
      <SchemaForm fields={PAGE_FIELDS} initial={{ title: "", slug: "", published: true }} hidden={{ template: "basic" }} action={savePage} submitLabel="Create page" />
    </>
  );
}
