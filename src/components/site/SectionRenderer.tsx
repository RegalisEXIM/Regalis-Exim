import { Suspense } from "react";
import { getFaqs, getPosts, getProducts, getSettings } from "@/lib/data";
import type { Section } from "@/lib/types";
import About from "./sections/About";
import Banner from "./sections/Banner";
import Contact from "./sections/Contact";
import Cta from "./sections/Cta";
import Faq from "./sections/Faq";
import Features from "./sections/Features";
import Gallery from "./sections/Gallery";
import Hero from "./sections/Hero";
import Insights from "./sections/Insights";
import Marquee from "./sections/Marquee";
import PageHeader from "./sections/PageHeader";
import Process from "./sections/Process";
import Products from "./sections/Products";
import RichText from "./sections/RichText";
import ShippingCalculator from "./sections/ShippingCalculator";
import Stats from "./sections/Stats";
import Testimonials from "./sections/Testimonials";

export default async function SectionRenderer({ sections, pageTitle }: { sections: Section[]; pageTitle?: string }) {
  const [products, posts, faqs, settings] = await Promise.all([getProducts(), getPosts(), getFaqs(), getSettings()]);
  return (
    <>
      {sections.map((s, idx) => {
        const d = s.data ?? {};
        const prev = sections[idx - 1];
        switch (s.type) {
          case "hero": return <Hero key={s.id} d={d} />;
          case "marquee": return <Marquee key={s.id} d={d} afterHero={prev?.type === "hero"} />;
          case "about": return <About key={s.id} d={d} id={s.id.replace(/[^a-z0-9]/gi, "")} />;
          case "stats": return <Stats key={s.id} d={d} />;
          case "features": return <Features key={s.id} d={d} />;
          case "products": return <Products key={s.id} d={d} products={products} />;
          case "process": return <Process key={s.id} d={d} />;
          case "banner": return <Banner key={s.id} d={d} />;
          case "testimonials": return <Testimonials key={s.id} d={d} />;
          case "gallery": return <Gallery key={s.id} d={d} />;
          case "insights": return <Insights key={s.id} d={d} posts={posts} />;
          case "cta": return <Cta key={s.id} d={d} />;
          case "page_header": return <PageHeader key={s.id} d={d} crumbs={pageTitle ? [{ label: pageTitle }] : undefined} />;
          case "faq": return <Faq key={s.id} d={d} faqs={faqs} />;
          case "shipping_calculator": return <ShippingCalculator key={s.id} d={d} />;
          case "rich_text": return <RichText key={s.id} d={d} />;
          case "contact":
            return (
              <Suspense key={s.id}>
                <Contact d={d} settings={settings} products={products.map((p) => p.name)} />
              </Suspense>
            );
          default: return null;
        }
      })}
    </>
  );
}
