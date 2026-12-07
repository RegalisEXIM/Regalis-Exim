import type { ReactNode } from "react";

export function SectionHead({ eyebrow, title, text, center = true, as = "h2" }: { eyebrow?: string; title?: string; text?: string; center?: boolean; as?: "h1" | "h2" }) {
  if (!eyebrow && !title && !text) return null;
  const H = as;
  return (
    <div className={`section-head ${center ? "center" : ""}`}>
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      {title ? <H className="h-lg">{title}</H> : null}
      {text ? <p className="lead">{text}</p> : null}
    </div>
  );
}

export function bgClass(bg?: string) {
  return bg === "mint" ? "bg-mint" : bg === "dark" ? "bg-dark" : "bg-white";
}

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section className={`section ${className}`} id={id}>
      {children}
    </section>
  );
}
