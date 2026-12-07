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
    return {
      source: "database",
      settings: { ...defaultSettings, emails: [], phones: [], socials: [], ...site },
      menus: (menus.data ?? []).map((m) => ({ ...m, items: (items.data ?? []).filter((i) => i.menu_id === m.id) })),
      pages: pages.data ?? [],
      sections: sections.data ?? [],
      products: products.data ?? [],
      posts: posts.data ?? [],
      faqs: faqs.data ?? [],
    };
  } catch (e) {
    console.error("[regalis] Could not load content from Supabase, showing default content instead:", e);
    return defaultsSnapshot();
  }
}

/** All public content, cached until something is changed in the admin panel. */
export const getSnapshot = unstable_cache(loadSnapshot, ["site-snapshot-v23"], { tags: [CONTENT_TAG], revalidate: 3600 });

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
