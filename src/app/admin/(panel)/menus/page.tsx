import SchemaForm from "@/components/admin/SchemaForm";
import { MENU_FIELDS } from "@/lib/admin-schemas";
import { rows } from "@/lib/admin-data";
import { deleteMenu, moveMenu, saveMenu } from "../../actions";
import ConfirmButton from "../ConfirmButton";

const LOC: Record<string, string> = { header: "Header", footer: "Footer column", footer_bottom: "Footer bottom" };

export default async function MenusPage() {
  const [menus, items] = await Promise.all([rows("menus"), rows("menu_items")]);
  return (
    <>
      <h1 className="page-title">Menus</h1>
      <p className="muted">The header menu, footer columns and footer bottom links. Open a menu to add, rename, reorder or hide links.</p>
      {menus.map((m) => (
        <details className="card collapsible" key={m.id}>
          <summary>
            <span><strong>{m.name}</strong> <span className="badge">{LOC[m.location] ?? m.location}</span> <span className="muted small">{items.filter((i) => i.menu_id === m.id).length} links</span></span>
            <span className="row-actions" >
              <form action={moveMenu}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="dir" value="-1" /><button className="icon-btn" title="Move up">↑</button></form>
              <form action={moveMenu}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="dir" value="1" /><button className="icon-btn" title="Move down">↓</button></form>
              <form action={deleteMenu}><input type="hidden" name="id" value={m.id} /><ConfirmButton className="abtn sm ghost danger" message="Delete this menu and all its links?">Delete</ConfirmButton></form>
            </span>
          </summary>
          <SchemaForm
            fields={MENU_FIELDS}
            hidden={{ id: m.id }}
            initial={{ name: m.name, location: m.location, items: items.filter((i) => i.menu_id === m.id).map(({ label, href, new_tab, visible }) => ({ label, href, new_tab, visible })) }}
            action={saveMenu}
            submitLabel="Save menu"
          />
        </details>
      ))}
      <details className="card collapsible">
        <summary><strong>+ Add a new menu</strong></summary>
        <SchemaForm fields={MENU_FIELDS} initial={{ name: "", location: "footer", items: [] }} action={saveMenu} submitLabel="Create menu" />
      </details>
    </>
  );
}
