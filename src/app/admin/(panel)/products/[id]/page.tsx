import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaForm from "@/components/admin/SchemaForm";
import { PRODUCT_FIELDS } from "@/lib/admin-schemas";
import { row } from "@/lib/admin-data";
import type { Product } from "@/lib/types";
import { saveProduct } from "../../../actions";

const BLANK = {
  name: "", slug: "", category: "Cumin Seeds", badge: "", subtitle: "", summary: "", description: "", image_url: "", published: true,
  specs: ["Origin", "Purity", "Cleaning", "Packaging", "Bag sizes", "Shipment", "Loading port", "Minimum order"].map((label) => ({ label, value: "" })),
  highlights: [{ label: "Purity", value: "" }, { label: "Cleaning", value: "" }, { label: "Packing", value: "" }],
};

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  const { id } = await params;
  const { created } = await searchParams;
  const isNew = id === "new";
  const p = isNew ? null : await row<Product>("products", id);
  if (!isNew && !p) notFound();
  return (
    <>
      <div className="crumb"><Link href="/admin/products">Products</Link> / {isNew ? "New" : p!.name}</div>
      <div className="title-row">
        <h1 className="page-title">{isNew ? "New product" : p!.name}</h1>
        {p ? <a className="abtn ghost" href={`/products/${p.slug}`} target="_blank" rel="noreferrer">View ↗</a> : null}
      </div>
      {created ? <div className="alert-a ok">Product created.</div> : null}
      <SchemaForm fields={PRODUCT_FIELDS} initial={p ? { ...p } : BLANK} hidden={p ? { id: p.id } : undefined} action={saveProduct} submitLabel={isNew ? "Create product" : "Save product"} />
    </>
  );
}
