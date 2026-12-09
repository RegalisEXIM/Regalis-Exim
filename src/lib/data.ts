import "server-only";
import { unstable_cache } from "next/cache";
import { db, isSupabaseConfigured } from "./supabase";
import { defaultFaqs, defaultMenus, defaultPosts, defaultProducts, defaultSettings, fallbackPages } from "./defaults";
import type { Faq, Menu, Page, Post, Product, Section, SiteSettings } from "./types";

export const CONTENT_TAG = "content";

type Snapshot = {
  source: "database" | "defaults";
  settings: SiteSettings;
  menus: Menu[];
  pages: Page[];
  sections: Section[];
  products: Product[];
  posts: Post[];
  faqs: Faq[];
};

function defaultsSnapshot(): Snapshot {
  return {
    source: "defaults",
    settings: defaultSettings,
    menus: defaultMenus,
    pages: fallbackPages.map((p) => p.page),
    sections: fallbackPages.flatMap((p) => p.sections),
    products: defaultProducts,
    posts: defaultPosts,
    faqs: defaultFaqs,
  };
}


/* One-time content update: give the three starter insights their new cover images.
   Only replaces covers that still point at a built-in /images/ file, so covers uploaded in the admin are kept. */
const MIGRATION_KEY = "migration-insight-covers-2026-12";
const NEW_COVERS: Record<string, string> = {
  "machine-cleaned-vs-sortex-cleaned-cumin": "/images/insight-machine-vs-sortex.jpg",
  "why-unjha-is-the-heart-of-indias-cumin-trade": "/images/insight-unjha.jpg",
  "shipping-cumin-from-mundra-fcl-vs-lcl": "/images/insight-mundra-fcl-lcl.jpg",
};

async function migrateInsightCovers(postRows: any[]) {
  const sb = db();
  const out = [...postRows];
  for (let i = 0; i < out.length; i++) {
    const p = out[i];
    const next = NEW_COVERS[p.slug];
    const builtIn = !p.cover_url || String(p.cover_url).startsWith("/images/");
    if (next && builtIn && p.cover_url !== next) {
      const { error } = await sb.from("posts").update({ cover_url: next }).eq("id", p.id);
      if (error) { console.error("[regalis] cover update failed:", error.message); return postRows; }
      out[i] = { ...p, cover_url: next };
    }
  }
  await sb.from("settings").upsert({ key: MIGRATION_KEY, value: { at: new Date().toISOString() } });
  return out;
}


/* One-time content update: every inner-page banner (page header section) uses the cumin texture image.
   Only replaces built-in /images/ files, so a banner image uploaded in the admin is kept. */
const BANNER_MIGRATION_KEY = "migration-page-banners-2026-12";
const BANNER_IMAGE = "/images/banner-cumin-texture.jpg";

async function migratePageBanners(sectionRows: any[]) {
  const sb = db();
  const out = [...sectionRows];
  for (let i = 0; i < out.length; i++) {
    const s = out[i];
    if (s.type !== "page_header") continue;
    const img = s.data?.image;
    if (img === BANNER_IMAGE || (img && !String(img).startsWith("/images/"))) continue;
    const data = { ...(s.data ?? {}), image: BANNER_IMAGE };
    const { error } = await sb.from("sections").update({ data }).eq("id", s.id);
    if (error) { console.error("[regalis] banner update failed:", error.message); return sectionRows; }
    out[i] = { ...s, data };
  }
  await sb.from("settings").upsert({ key: BANNER_MIGRATION_KEY, value: { at: new Date().toISOString() } });
  return out;
}


/* One-time content update: Mundra Port section on Export Services gets its new photo.
   Only replaces a built-in /images/ file, so an image uploaded in the admin is kept. */
const MUNDRA_MIGRATION_KEY = "migration-mundra-image-2026-12";
const MUNDRA_IMAGE = "/images/export-mundra-port.jpg";

async function migrateMundraImage(sectionRows: any[]) {
  const sb = db();
  const out = [...sectionRows];
  for (let i = 0; i < out.length; i++) {
    const s = out[i];
    if (s.type !== "about" || !/gateway port/i.test(String(s.data?.title ?? ""))) continue;
    const img = s.data?.image;
    if (img === MUNDRA_IMAGE || (img && !String(img).startsWith("/images/"))) continue;
    const data = { ...(s.data ?? {}), image: MUNDRA_IMAGE };
    const { error } = await sb.from("sections").update({ data }).eq("id", s.id);
    if (error) { console.error("[regalis] Mundra image update failed:", error.message); return sectionRows; }
    out[i] = { ...s, data };
  }
  await sb.from("settings").upsert({ key: MUNDRA_MIGRATION_KEY, value: { at: new Date().toISOString() } });
  return out;
}


/* One-time content update: "How ordering works" step photos (keeps admin uploads).
   The key includes the step list, so adding a step here re-runs it once. */
const STEP_IMAGES: Record<string, string> = {
  "enquiry": "/images/step-enquiry.jpg",
  "specification & quote": "/images/step-specification-quote.jpg",
  "processing & packing": "/images/step-processing-packing.jpg",
  "shipment & documents": "/images/step-shipment-documents.jpg",
};
const ENQUIRY_MIGRATION_KEY = "migration-step-images:" + Object.keys(STEP_IMAGES).join("|");

async function migrateEnquiryStep(sectionRows: any[]) {
  const sb = db();
  const out = [...sectionRows];
  for (let i = 0; i < out.length; i++) {
    const s = out[i];
    if (s.type !== "process" || !Array.isArray(s.data?.steps)) continue;
    let changed = false;
    const steps = s.data.steps.map((st: any) => {
      const img = st?.image;
      const want = STEP_IMAGES[String(st?.title ?? "").trim().toLowerCase()];
      if (want && img !== want && (!img || String(img).startsWith("/images/"))) {
        changed = true;
        return { ...st, image: want };
      }
      return st;
    });
    if (!changed) continue;
    const data = { ...s.data, steps };
    const { error } = await sb.from("sections").update({ data }).eq("id", s.id);
    if (error) { console.error("[regalis] step image update failed:", error.message); return sectionRows; }
    out[i] = { ...s, data };
  }
  await sb.from("settings").upsert({ key: ENQUIRY_MIGRATION_KEY, value: { at: new Date().toISOString() } });
  return out;
}

async function loadSnapshot(): Promise<Snapshot> {
  if (!isSupabaseConfigured()) return defaultsSnapshot();
  try {
    const sb = db();
    const [settings, menus, items, pages, sections, products, posts, faqs] = await Promise.all([
      sb.from("settings").select("key,value"),
      sb.from("menus").select("*").order("position"),
      sb.from("menu_items").select("*").order("position"),
      sb.from("pages").select("*").order("position"),
      sb.from("sections").select("*").order("position"),
      sb.from("products").select("*").order("position"),
      sb.from("posts").select("*").order("published_at", { ascending: false }),
      sb.from("faqs").select("*").order("position"),
    ]);
    const err = [settings, menus, items, pages, sections, products, posts, faqs].find((r) => r.error)?.error;
    if (err) throw err;
    const rows = settings.data ?? [];
    const seeded = rows.some((r) => r.key === "seeded");
    if (!seeded) return defaultsSnapshot();
    const site = rows.find((r) => r.key === "site")?.value ?? {};
    let postRows = posts.data ?? [];
    let sectionRows = sections.data ?? [];
    if (!rows.some((r) => r.key === BANNER_MIGRATION_KEY)) sectionRows = await migratePageBanners(sectionRows);
    if (!rows.some((r) => r.key === MUNDRA_MIGRATION_KEY)) sectionRows = await migrateMundraImage(sectionRows);
    if (!rows.some((r) => r.key === ENQUIRY_MIGRATION_KEY)) sectionRows = await migrateEnquiryStep(sectionRows);
    if (!rows.some((r) => r.key === MIGRATION_KEY)) postRows = await migrateInsightCovers(postRows);
    return {
      source: "database",
      settings: { ...defaultSettings, emails: [], phones: [], socials: [], ...site },
      menus: (menus.data ?? []).map((m) => ({ ...m, items: (items.data ?? []).filter((i) => i.menu_id === m.id) })),
      pages: pages.data ?? [],
      sections: sectionRows,
      products: products.data ?? [],
      posts: postRows,
      faqs: faqs.data ?? [],
    };
  } catch (e) {
    console.error("[regalis] Could not load content from Supabase, showing default content instead:", e);
    return defaultsSnapshot();
  }
}

/** All public content, cached until something is changed in the admin panel. */
export const getSnapshot = unstable_cache(loadSnapshot, ["site-snapshot-v35"], { tags: [CONTENT_TAG], revalidate: 3600 });

export async function getSettings() {
  return (await getSnapshot()).settings;
}

export async function getMenus() {
  const s = await getSnapshot();
  return s.menus.map((m) => ({ ...m, items: m.items.filter((i) => i.visible).sort((a, b) => a.position - b.position) }));
}

export async function getPageBySlug(slug: string) {
  const s = await getSnapshot();
  const page = s.pages.find((p) => p.slug === slug && p.published);
  if (!page) return null;
  const sections = s.sections.filter((x) => x.page_id === page.id && x.visible).sort((a, b) => a.position - b.position);
  return { page, sections };
}

export async function getPublishedPages() {
  return (await getSnapshot()).pages.filter((p) => p.published);
}

export async function getProducts() {
  return (await getSnapshot()).products.filter((p) => p.published).sort((a, b) => a.position - b.position);
}

export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug) ?? null;
}

export async function getPosts() {
  return (await getSnapshot()).posts
    .filter((p) => p.published && new Date(p.published_at).getTime() <= Date.now())
    .sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at));
}

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

export async function getFaqs() {
  return (await getSnapshot()).faqs.filter((f) => f.visible).sort((a, b) => a.position - b.position);
}
