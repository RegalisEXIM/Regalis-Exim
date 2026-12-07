"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/admin", "Dashboard", "◧"],
  ["/admin/settings", "Site settings", "⚙"],
  ["/admin/menus", "Menus", "☰"],
  ["/admin/pages", "Pages & sections", "▤"],
  ["/admin/products", "Products", "◆"],
  ["/admin/insights", "Insights", "✎"],
  ["/admin/faqs", "FAQs", "?"],
  ["/admin/enquiries", "Enquiries", "✉"],
  ["/admin/media", "Media library", "▣"],
];

export default function Nav() {
  const p = usePathname();
  return (
    <nav className="side-nav">
      {LINKS.map(([href, label, ico]) => {
        const active = href === "/admin" ? p === "/admin" : p.startsWith(href);
        return (
          <Link key={href} href={href} className={active ? "active" : ""}>
            <span className="ico">{ico}</span>{label}
          </Link>
        );
      })}
    </nav>
  );
}
