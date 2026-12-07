import Link from "next/link";
import type { SiteSettings } from "@/lib/types";

export default function Logo({ settings, footer }: { settings: SiteSettings; footer?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label={`${settings.siteName} ${settings.siteNameAccent ?? ""} home`}>
      {settings.logoUrl && !footer ? <img src={settings.logoUrl} alt="" /> : null}
      <span className="logo-text">
        <span className="logo-name">
          {settings.siteName}
          {settings.siteNameAccent ? <span> {settings.siteNameAccent}</span> : null}
        </span>
        {settings.logoSubtext && !footer ? <span className="logo-sub">{settings.logoSubtext}</span> : null}
      </span>
    </Link>
  );
}
