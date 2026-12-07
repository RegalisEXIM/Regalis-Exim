import SchemaForm from "@/components/admin/SchemaForm";
import { SETTINGS_FIELDS, SETTINGS_GROUPS } from "@/lib/admin-schemas";
import { db } from "@/lib/supabase";
import { defaultSettings } from "@/lib/defaults";
import { saveSettings } from "../../actions";

export default async function SettingsPage() {
  const { data } = await db().from("settings").select("value").eq("key", "site").maybeSingle();
  const initial = { ...defaultSettings, ...(data?.value ?? {}) };
  return (
    <>
      <h1 className="page-title">Site settings</h1>
      <p className="muted">Website name, logo, contact details, WhatsApp, footer, SEO and colours.</p>
      <SchemaForm fields={SETTINGS_FIELDS} groups={SETTINGS_GROUPS} initial={initial} action={saveSettings} />
    </>
  );
}
