import Link from "next/link";
import type { ReactNode } from "react";

export function isExternal(href = "") {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

export default function SmartLink({ href = "#", className, children, newTab }: { href?: string; className?: string; children: ReactNode; newTab?: boolean }) {
  if (isExternal(href) || newTab) {
    return (
      <a href={href} className={className} target={newTab || /^https?:/.test(href) ? "_blank" : undefined} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href || "#"} className={className}>
      {children}
    </Link>
  );
}
