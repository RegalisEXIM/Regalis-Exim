import type { Menu, SiteSettings } from "@/lib/types";
import Icon from "../Icon";
import Logo from "./Logo";
import SmartLink from "./SmartLink";

export const telHref = (v: string) => `tel:${v.replace(/[^\d+]/g, "")}`;

export default function Footer({ settings, menus }: { settings: SiteSettings; menus: Menu[] }) {
  const cols = menus.filter((m) => m.location === "footer" && m.items.length);
  const bottom = menus.find((m) => m.location === "footer_bottom");
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid" style={{ ["--cols" as any]: cols.length }}>
        <div className="footer-brand">
          <Logo settings={settings} footer />
          {settings.footerAbout ? <p>{settings.footerAbout}</p> : null}
          {settings.socials?.length ? (
            <div className="socials">
              {settings.socials.map((s, i) => (
                <SmartLink key={i} href={s.href}>{s.label}</SmartLink>
              ))}
            </div>
          ) : null}
        </div>
        {cols.map((m) => (
          <div key={m.id}>
            <h4>{m.name}</h4>
            <ul>
              {m.items.map((i) => (
                <li key={i.id}><SmartLink href={i.href} newTab={i.new_tab}>{i.label}</SmartLink></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4>Contact Us</h4>
          <ul className="fcontact">
            {settings.phones?.map((p, i) => (
              <li key={`p${i}`}><Icon name="phone" /><a href={telHref(p.value)}>{p.value}</a></li>
            ))}
            {settings.emails?.map((e, i) => (
              <li key={`e${i}`}><Icon name="mail" /><a href={`mailto:${e.value}`}>{e.value}</a></li>
            ))}
            {settings.address ? <li><Icon name="pin" /><span>{settings.address}</span></li> : null}
            {settings.businessHours ? <li><Icon name="clock" /><span>{settings.businessHours}</span></li> : null}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{(settings.copyright || `© {year} ${settings.siteName}`).replace("{year}", String(year))}</span>
        {bottom?.items.length ? (
          <nav>
            {bottom.items.map((i) => (
              <SmartLink key={i.id} href={i.href} newTab={i.new_tab}>{i.label}</SmartLink>
            ))}
          </nav>
        ) : null}
      </div>
    </footer>
  );
}
