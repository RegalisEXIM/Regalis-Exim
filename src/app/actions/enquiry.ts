"use server";
import { db, isSupabaseConfigured } from "@/lib/supabase";
import { headers } from "next/headers";

export type EnquiryState = { ok: boolean; error?: string };

const s = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: bots fill hidden fields
  if (s(form.get("website"), 200)) return { ok: true };
  const name = s(form.get("name"), 120);
  const email = s(form.get("email"), 160);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter your name and a valid email address." };
  if (!isSupabaseConfigured()) return { ok: false, error: "The enquiry form is not connected yet. Please contact us by email or phone." };
  const h = await headers();
  const { error } = await db().from("enquiries").insert({
    name,
    email,
    phone: s(form.get("phone"), 60) || null,
    company: s(form.get("company"), 160) || null,
    country: s(form.get("country"), 120) || null,
    product: s(form.get("product"), 160) || null,
    quantity: s(form.get("quantity"), 200) || null,
    message: s(form.get("message"), 4000) || null,
    source: (h.get("referer") || "").slice(0, 300) || null,
  });
  if (error) {
    console.error("[enquiry]", error);
    return { ok: false, error: "Sorry, something went wrong. Please try again or email us directly." };
  }
  return { ok: true };
}
