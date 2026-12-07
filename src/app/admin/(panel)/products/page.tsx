import Link from "next/link";
import { rows } from "@/lib/admin-data";
import type { Product } from "@/lib/types";
import RowActions from "../RowActions";

export default async function ProductsList() {
  const list = await rows<Product>("products");
  return (
    <>
      <div className="title-row">
        <div><h1 className="page-title">Products</h1><p className="muted">Products appear on the Products page, the home page and their own detail pages.</p></div>
        <Link href="/admin/products/new" className="abtn primary">+ New product</Link>
      </div>
      <div className="table-card">
        <table className="atable">
          <thead><tr><th /><th>Product</th><th>Badge</th><th>Status</th><th /></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td className="thumb">{p.image_url ? <img src={p.image_url} alt="" /> : null}</td>
                <td><Link href={`/admin/products/${p.id}`} className="strong-link">{p.name}</Link><div className="muted small">/products/{p.slug}</div></td>
                <td>{p.badge}</td>
                <td>{p.published ? <span className="badge green">Published</span> : <span className="badge">Hidden</span>}</td>
                <td><div className="row-actions"><Link href={`/admin/products/${p.id}`} className="abtn sm">Edit</Link><RowActions table="products" id={p.id} back="/admin/products" toggleLabel={p.published ? "Hide" : "Publish"} /></div></td>
              </tr>
            ))}
            {!list.length ? <tr><td colSpan={5} className="muted center">No products yet.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
