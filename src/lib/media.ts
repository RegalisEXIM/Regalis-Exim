import "server-only";
import { db, isSupabaseConfigured, MEDIA_BUCKET } from "./supabase";

export const BUILT_IN_IMAGES = [
  "/images/hero-cumin.jpg", "/images/about-cumin.jpg", "/images/banner-cumin.jpg", "/images/texture-cumin.jpg",
  "/images/product-sortex.jpg", "/images/product-sortex-bowl.jpg", "/images/product-machine-bowl.jpg", "/images/banner-cumin-texture.jpg", "/images/product-machine.jpg", "/images/logo.svg", "/images/logo-r.png", "/images/favicon-r.png", "/images/r-mark.png", "/images/hero-cumin-green.jpg", "/images/about-cumin-golden.jpg", "/images/cumin-seed.webp", "/images/step-sourcing.jpg", "/images/step-cleaning.jpg", "/images/step-packing.jpg", "/images/step-loading.jpg", "/images/icon-cleaning.png", "/images/insight-machine-vs-sortex.jpg", "/images/insight-unjha.jpg", "/images/insight-mundra-fcl-lcl.jpg",
].map((url) => ({ name: url.split("/").pop()!, url, builtIn: true }));

export async function listMedia(includeBuiltIn = false) {
  const files: { name: string; url: string; builtIn?: boolean; size?: number; created_at?: string | null }[] = [];
  if (isSupabaseConfigured()) {
    const { data } = await db().storage.from(MEDIA_BUCKET).list("", { limit: 1000, sortBy: { column: "created_at", order: "desc" } });
    for (const f of data ?? []) {
      if (!f.id) continue; // skip folders
      files.push({ name: f.name, url: db().storage.from(MEDIA_BUCKET).getPublicUrl(f.name).data.publicUrl, size: (f.metadata as any)?.size, created_at: f.created_at ?? undefined });
    }
  }
  return includeBuiltIn ? [...files, ...BUILT_IN_IMAGES] : files;
}
