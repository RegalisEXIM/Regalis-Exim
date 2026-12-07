"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { MenuItem, SiteSettings } from "@/lib/types";
import Logo from "./Logo";
import SmartLink from "./SmartLink";

export default function Header({ settings, items }: { settings: SiteSettings; items: MenuItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="container header-inner">
        <Logo settings={settings} />
        <nav className="nav" aria-label="Main">
          {items.map((i) => (
            <SmartLink key={i.id} href={i.href} newTab={i.new_tab} className={isActive(i.href) ? "active" : ""}>
              {i.label}
            </SmartLink>
          ))}
        </nav>
        <div className="header-cta">
          {settings.headerCta?.label ? (
            <SmartLink href={settings.headerCta.href} className="btn btn-dark btn-sm">
              {settings.headerCta.label}
            </SmartLink>
          ) : null}
          <button className="menu-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
          </button>
        </div>
      </div>
      <div className="mobile-nav">
        {items.map((i) => (
          <SmartLink key={i.id} href={i.href} newTab={i.new_tab}>
            {i.label}
          </SmartLink>
        ))}
        {settings.headerCta?.label ? (
          <Link href={settings.headerCta.href || "/"} className="btn btn-gold">
            {settings.headerCta.label}
          </Link>
        ) : null}
      </div>
    </header>
  );
}
