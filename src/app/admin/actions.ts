"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkCredentials, requireAdmin } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/data";
import { defaultFaqs, defaultMenus, defaultPages, defaultPosts, defaultProducts, defaultSettings } from "@/lib/defaults";
import { SECTION_TYPES } from "@/lib/fields";
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";
import { db, MEDIA_BUCKET } from "@/lib/supabase";

export type ActionState = { ok?: boolean; error?: string; message?: string; t?: number };

const ok = (message = "Saved"): ActionState => ({ ok: true, message, t: Date.now() });
const fail = (error: string): ActionState => ({ ok: false, error, t: Date.now() });

function refresh() {
  revalidateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

function parse(fd: FormData): Record<string, any> {
  try {
    return JSON.parse(String(fd.get("data") || "{}"));
  } catch {
    return {};
  }
}

export async function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9/]+/g, "-").replace(/-+/g, "-").replace(/^[-/]+|[-/]+$/g, "");
}

function dbError(e: { message: string; code?: string } | null) {
  if (!e) return null;
  if (e.code === "23505") return "That URL slug is already used. Please choose another one.";
  if (e.code === "42P01" || /relation .* does not exist/.test(e.message)) return "Database tables not found. Run supabase/schema.sql in the Supabase SQL editor first.";
  return e.message;
}

async function nextPosition(table: string, filter?: [string, string]) {
  let q = db().from(table).select("position").order("position", { ascending: false }).limit(1);
  if (filter) q = q.eq(filter[0], filter[1]);
  const { data } = await q;
  return ((data?.[0]?.position as number) ?? -1) + 1;
}

async function reorder(table: string, id: string, dir: number, scope?: string) {
  const sb = db();
  let scopeVal: string | undefined;
  if (scope) {
    const { data } = await sb.from(table).select(scope).eq("id", id).single();
    scopeVal = (data as any)?.[scope];
  }
  let q = sb.from(table).select("id,position").order("position");
  if (scope && scopeVal) q = q.eq(scope, scopeVal);
  const { data: rows } = await q;
  if (!rows) return;
  const i = rows.findIndex((r) => r.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= rows.length) return;
  [rows[i], rows[j]] = [rows[j], rows[i]];
  await Promise.all(rows.map((r, k) => sb.from(table).update({ position: k }).eq("id", r.id)));
}

/* ---------------- Auth ---------------- */

export async function login(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const email = String(fd.get("email") || "");
  const password = String(fd.get("password") || "");
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.AUTH_SECRET) {
    return fail("Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and AUTH_SECRET in your .env file and restart.");
  }
  if (!checkCredentials(email, password)) {
    await new Promise((r) => setTimeout(r, 800));
    return fail("Incorrect email or password.");
  }
  const token = await createSessionToken(email.trim().toLowerCase());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ---------------- Seed / reset ---------------- */

async function wipe() {
  const sb = db();
  for (const t of ["sections", "pages", "menu_items", "menus", "products", "posts", "faqs"]) {
    const { error } = await sb.from(t).delete().not("id", "is", null);
    if (error) throw error;
  }
  await sb.from("settings").delete().in("key", ["site", "seeded"]);
}

async function seed() {
  const sb = db();
  const strip = <T extends { id?: string }>(o: T) => { const { id, ...rest } = o; return rest; };
  let r: any = await sb.from("settings").upsert({ key: "site", value: defaultSettings });
  if (r.error) throw r.error;
  for (const m of defaultMenus) {
    const { data, error } = await sb.from("menus").insert({ name: m.name, location: m.location, position: m.position }).select("id").single();
    if (error) throw error;
    if (m.items.length) {
      r = await sb.from("menu_items").insert(m.items.map(({ id, menu_id, ...it }) => ({ ...it, menu_id: data.id })));
      if (r.error) throw r.error;
    }
  }
  for (const p of defaultPages) {
    const { data, error } = await sb.from("pages").insert(p.page).select("id").single();
    if (error) throw error;
    r = await sb.from("sections").insert(p.sections.map((s, i) => ({ page_id: data.id, type: s.type, label: s.label ?? null, position: i, visible: s.visible ?? true, data: s.data })));
    if (r.error) throw r.error;
  }
  r = await sb.from("products").insert(defaultProducts.map(strip));
  if (r.error) throw r.error;
  r = await sb.from("posts").insert(defaultPosts.map(strip));
  if (r.error) throw r.error;
  r = await sb.from("faqs").insert(defaultFaqs.map(strip));
  if (r.error) throw r.error;
  r = await sb.from("settings").upsert({ key: "seeded", value: { at: new Date().toISOString() } });
  if (r.error) throw r.error;
}

export async function seedContent(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const mode = String(fd.get("mode") || "seed");
  if (mode === "reset" && String(fd.get("confirm") || "").trim().toUpperCase() !== "RESET") {
    return fail('Type RESET in the box to confirm.');
  }
  try {
    const { data } = await db().from("settings").select("key").eq("key", "seeded");
    if (data?.length && mode !== "reset") return fail("Content is already loaded.");
    await wipe();
    await seed();
  } catch (e: any) {
    return fail(dbError(e) || "Could not load the default content.");
  }
  refresh();
  return ok(mode === "reset" ? "Everything has been reset to the default content." : "Default content loaded. You can now edit everything.");
}

/* ---------------- Settings ---------------- */

export async function saveSettings(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const data = parse(fd);
  const { error } = await db().from("settings").upsert({ key: "site", value: data, updated_at: new Date().toISOString() });
  if (error) return fail(dbError(error)!);
  refresh();
  return ok("Site settings saved");
}

/* ---------------- Menus ---------------- */

export async function saveMenu(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const sb = db();
  const d = parse(fd);
  let id = String(fd.get("id") || "");
  if (!d.name) return fail("Please give the menu a name.");
  const row = { name: d.name, location: d.location || "footer" };
  if (id) {
    const { error } = await sb.from("menus").update(row).eq("id", id);
    if (error) return fail(dbError(error)!);
  } else {
    const { data, error } = await sb.from("menus").insert({ ...row, position: await nextPosition("menus") }).select("id").single();
    if (error) return fail(dbError(error)!);
    id = data.id;
  }
  const items = (Array.isArray(d.items) ? d.items : []).filter((i: any) => i.label);
  const del = await sb.from("menu_items").delete().eq("menu_id", id);
  if (del.error) return fail(dbError(del.error)!);
  if (items.length) {
    const { error } = await sb.from("menu_items").insert(
      items.map((i: any, k: number) => ({ menu_id: id, label: i.label, href: i.href || "/", new_tab: !!i.new_tab, visible: i.visible !== false, position: k }))
    );
    if (error) return fail(dbError(error)!);
  }
  refresh();
  if (!fd.get("id")) redirect(`/admin/menus?saved=1`);
  return ok("Menu saved");
}

export async function deleteMenu(fd: FormData) {
  await requireAdmin();
  await db().from("menus").delete().eq("id", String(fd.get("id")));
  refresh();
  redirect("/admin/menus");
}

export async function moveMenu(fd: FormData) {
  await requireAdmin();
  await reorder("menus", String(fd.get("id")), Number(fd.get("dir")));
  refresh();
}

/* ---------------- Pages ---------------- */

export async function savePage(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const d = parse(fd);
  const id = String(fd.get("id") || "");
  const isHome = fd.get("isHome") === "1";
  if (!d.title) return fail("Please enter a page title.");
  const slug = isHome ? "" : await slugify(d.slug || d.title);
  if (!isHome && !slug) return fail("Please enter a URL slug.");
  if (!isHome && ["admin", "api", "_next"].includes(slug.split("/")[0])) return fail("That slug is reserved. Please choose another.");
  const row = { title: d.title, slug, meta_title: d.meta_title || null, meta_description: d.meta_description || null, published: d.published !== false, updated_at: new Date().toISOString() };
  const sb = db();
  if (id) {
    const { error } = await sb.from("pages").update(row).eq("id", id);
    if (error) return fail(dbError(error)!);
    refresh();
    return ok("Page saved");
  }
  const { data, error } = await sb.from("pages").insert({ ...row, position: await nextPosition("pages") }).select("id").single();
  if (error) return fail(dbError(error)!);
  const tpl = String(fd.get("template") || "basic");
  if (tpl === "basic") {
    await sb.from("sections").insert([
      { page_id: data.id, type: "page_header", position: 0, data: { eyebrow: d.title, title: d.title, text: "", image: "/images/banner-cumin-texture.jpg" } },
      { page_id: data.id, type: "rich_text", position: 1, data: { title: "", body: "Write your content here.", align: "left", background: "white" } },
      { page_id: data.id, type: "cta", position: 2, data: { eyebrow: "Work with us", title: "Let's Talk Cumin", text: "Tell us your grade, volume and destination port.", primaryCta: { label: "Request a Quote", href: "/contact" }, image: "/images/banner-cumin.jpg" } },
    ]);
  }
  refresh();
  redirect(`/admin/pages/${data.id}`);
}

export async function deletePage(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  const { data } = await db().from("pages").select("slug").eq("id", id).single();
  if (data && data.slug === "") redirect("/admin/pages?error=home");
  await db().from("pages").delete().eq("id", id);
  refresh();
  redirect("/admin/pages");
}

export async function movePage(fd: FormData) {
  await requireAdmin();
  await reorder("pages", String(fd.get("id")), Number(fd.get("dir")));
  refresh();
}

/* ---------------- Sections ---------------- */

export async function addSection(fd: FormData) {
  await requireAdmin();
  const pageId = String(fd.get("page_id"));
  const type = String(fd.get("type"));
  const def = SECTION_TYPES[type];
  if (!def) return;
  const { data, error } = await db()
    .from("sections")
    .insert({ page_id: pageId, type, position: await nextPosition("sections", ["page_id", pageId]), data: def.defaults, visible: true })
    .select("id")
    .single();
  if (error) throw new Error(dbError(error)!);
  refresh();
  redirect(`/admin/pages/${pageId}/sections/${data.id}`);
}

export async function saveSection(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = String(fd.get("id"));
  const d = parse(fd);
  const label = String(fd.get("label") || "") || null;
  const { error } = await db().from("sections").update({ data: d, label, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) return fail(dbError(error)!);
  refresh();
  return ok("Section saved");
}

export async function sectionCommand(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  const cmd = String(fd.get("cmd"));
  const sb = db();
  if (cmd === "up" || cmd === "down") await reorder("sections", id, cmd === "up" ? -1 : 1, "page_id");
  if (cmd === "toggle") {
    const { data } = await sb.from("sections").select("visible").eq("id", id).single();
    await sb.from("sections").update({ visible: !data?.visible }).eq("id", id);
  }
  if (cmd === "duplicate") {
    const { data } = await sb.from("sections").select("*").eq("id", id).single();
    if (data) {
      const { data: rows } = await sb.from("sections").select("id,position").eq("page_id", data.page_id).order("position");
      const after = (rows ?? []).filter((r) => r.position > data.position);
      await Promise.all(after.map((r) => sb.from("sections").update({ position: r.position + 1 }).eq("id", r.id)));
      await sb.from("sections").insert({ page_id: data.page_id, type: data.type, label: data.label, data: data.data, visible: data.visible, position: data.position + 1 });
    }
  }
  if (cmd === "delete") await sb.from("sections").delete().eq("id", id);
  refresh();
}

/* ---------------- Products ---------------- */

export async function saveProduct(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const d = parse(fd);
  const id = String(fd.get("id") || "");
  if (!d.name) return fail("Please enter a product name.");
  const slug = await slugify(d.slug || d.name);
  const clean = (a: any) => (Array.isArray(a) ? a.filter((x) => x?.label || x?.value) : []);
  const row = {
    name: d.name, slug, category: d.category || null, badge: d.badge || null, subtitle: d.subtitle || null,
    summary: d.summary || null, description: d.description || null, image_url: d.image_url || null,
    specs: clean(d.specs), highlights: clean(d.highlights), published: d.published !== false, updated_at: new Date().toISOString(),
  };
  const sb = db();
  if (id) {
    const { error } = await sb.from("products").update(row).eq("id", id);
    if (error) return fail(dbError(error)!);
    refresh();
    return ok("Product saved");
  }
  const { data, error } = await sb.from("products").insert({ ...row, position: await nextPosition("products") }).select("id").single();
  if (error) return fail(dbError(error)!);
  refresh();
  redirect(`/admin/products/${data.id}?created=1`);
}

/* ---------------- Posts ---------------- */

export async function savePost(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const d = parse(fd);
  const id = String(fd.get("id") || "");
  if (!d.title) return fail("Please enter a title.");
  const slug = await slugify(d.slug || d.title);
  const date = d.published_at ? new Date(d.published_at) : new Date();
  if (isNaN(+date)) return fail("Publish date should look like 2026-12-31.");
  const row = {
    title: d.title, slug, category: d.category || null, author: d.author || null, excerpt: d.excerpt || null,
    cover_url: d.cover_url || null, content: d.content || null, published: d.published !== false,
    published_at: date.toISOString(), updated_at: new Date().toISOString(),
  };
  const sb = db();
  if (id) {
    const { error } = await sb.from("posts").update(row).eq("id", id);
    if (error) return fail(dbError(error)!);
    refresh();
    return ok("Article saved");
  }
  const { data, error } = await sb.from("posts").insert(row).select("id").single();
  if (error) return fail(dbError(error)!);
  refresh();
  redirect(`/admin/insights/${data.id}?created=1`);
}

/* ---------------- FAQs ---------------- */

export async function saveFaq(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const d = parse(fd);
  const id = String(fd.get("id") || "");
  if (!d.question || !d.answer) return fail("Please enter both a question and an answer.");
  const row = { question: d.question, answer: d.answer, category: d.category || null, visible: d.visible !== false };
  const sb = db();
  if (id) {
    const { error } = await sb.from("faqs").update(row).eq("id", id);
    if (error) return fail(dbError(error)!);
    refresh();
    return ok("FAQ saved");
  }
  const { error } = await sb.from("faqs").insert({ ...row, position: await nextPosition("faqs") });
  if (error) return fail(dbError(error)!);
  refresh();
  redirect(`/admin/faqs`);
}

/* ---------------- Generic row commands (products, posts, faqs, enquiries) ---------------- */

const ROW_TABLES = ["products", "posts", "faqs", "enquiries"] as const;

export async function rowCommand(fd: FormData) {
  await requireAdmin();
  const table = String(fd.get("table")) as (typeof ROW_TABLES)[number];
  if (!ROW_TABLES.includes(table)) return;
  const id = String(fd.get("id"));
  const cmd = String(fd.get("cmd"));
  const sb = db();
  if (cmd === "delete") await sb.from(table).delete().eq("id", id);
  if ((cmd === "up" || cmd === "down") && table !== "posts" && table !== "enquiries") await reorder(table, id, cmd === "up" ? -1 : 1);
  if (cmd === "toggle") {
    const col = table === "faqs" ? "visible" : table === "enquiries" ? "is_read" : "published";
    const { data } = await sb.from(table).select(col).eq("id", id).single();
    await sb.from(table).update({ [col]: !(data as any)?.[col] }).eq("id", id);
  }
  if (table !== "enquiries") refresh();
  else revalidatePath("/admin", "layout");
  const back = String(fd.get("back") || "");
  if (back.startsWith("/admin")) redirect(back);
}

/* ---------------- Media ---------------- */

export async function deleteMedia(fd: FormData) {
  await requireAdmin();
  const name = String(fd.get("name") || "");
  if (name && !name.includes("..")) await db().storage.from(MEDIA_BUCKET).remove([name]);
  revalidatePath("/admin/media");
}
