import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { getMenus, getSettings } from "@/lib/data";

const color = (v?: string) => (v && /^#[0-9a-fA-F]{3,8}$/.test(v) ? v : undefined);

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, menus] = await Promise.all([getSettings(), getMenus()]);
  const header = menus.find((m) => m.location === "header");
  const vars = [
    ["--green", color(settings.colorPrimary)],
    ["--green-dark", color(settings.colorPrimaryDark)],
    ["--gold", color(settings.colorAccent)],
    ["--mint", color(settings.colorBackground)],
  ].filter(([, v]) => v).map(([k, v]) => `${k}:${v}`).join(";");
  return (
    <>
      {vars ? <style>{`:root{${vars}}`}</style> : null}
      {settings.announcement ? <div className="announce">{settings.announcement}</div> : null}
      <Header settings={settings} items={header?.items ?? []} />
      <main>{children}</main>
      <Footer settings={settings} menus={menus} />
      <WhatsAppButton settings={settings} />
    </>
  );
}
