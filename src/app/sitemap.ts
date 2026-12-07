import type { MetadataRoute } from "next";
import { getPosts, getProducts, getPublishedPages } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const [pages, products, posts] = await Promise.all([getPublishedPages(), getProducts(), getPosts()]);
  return [
    ...pages.map((p) => ({ url: `${base}/${p.slug}`, changeFrequency: "weekly" as const, priority: p.slug ? 0.8 : 1 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${base}/insights/${p.slug}`, lastModified: p.published_at, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
