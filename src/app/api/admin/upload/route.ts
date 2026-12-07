import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth";
import { db, isSupabaseConfigured, MEDIA_BUCKET } from "@/lib/supabase";

const MAX = 5 * 1024 * 1024; // 5 MB
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/svg+xml"];

export async function POST(req: Request) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received" }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "Please upload a JPG, PNG, WebP, GIF, AVIF or SVG image" }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "Image is larger than 5 MB. Please compress it first." }, { status: 400 });
  const base = file.name.toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "image";
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${Date.now()}-${base}.${ext}`;
  const { error } = await db().storage.from(MEDIA_BUCKET).upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) return NextResponse.json({ error: `Upload failed: ${error.message}` }, { status: 500 });
  const { data } = db().storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl, name: path });
}
