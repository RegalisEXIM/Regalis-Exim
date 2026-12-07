import "server-only";
import { db, isSupabaseConfigured } from "./supabase";

export async function adminStatus() {
  if (!isSupabaseConfigured()) return { configured: false, seeded: false, error: null as string | null };
  const { data, error } = await db().from("settings").select("key").eq("key", "seeded");
  if (error) return { configured: true, seeded: false, error: error.message };
  return { configured: true, seeded: !!data?.length, error: null };
}

export async function rows<T = any>(table: string, order = "position", ascending = true): Promise<T[]> {
  const { data, error } = await db().from(table).select("*").order(order, { ascending });
  if (error) throw new Error(error.message);
  return (data ?? []) as T[];
}

export async function row<T = any>(table: string, id: string): Promise<T | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data } = await db().from(table).select("*").eq("id", id).maybeSingle();
  return (data as T) ?? null;
}
