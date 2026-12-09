// Default content. Used (1) to seed the database from Admin -> Dashboard -> "Load default content"
// and (2) as a read-only fallback while the database is not configured or still empty.
import type { Faq, Menu, Page, Post, Product, Section, SiteSettings } from "./types";

const IMG = {
  hero: "/images/hero-cumin.jpg",
  heroBg: "/images/hero-cumin-green.jpg",
  about: "/images/about-cumin-golden.jpg",
  banner: "/images/banner-cumin.jpg",
  texture: "/images/texture-cumin.jpg",
  p1: "/images/product-sortex-bowl.jpg",
  p2: "/images/product-machine-bowl.jpg",
};

export const defaultSettings: SiteSettings = {
  siteName: "Regalis",
  siteNameAccent: "Exim",
  logoUrl: "/images/logo-r.png",
  logoSubtext: "Cumin Seed Exporters · India",
  tagline: "Export-grade cumin seeds from Unjha, Gujarat, shipped worldwide from Mundra Port.",
  footerAbout:
    "Regalis Exim supplies machine-cleaned and Sortex-cleaned whole cumin seeds from Unjha, Gujarat to importers, packers and spice traders worldwide.",
  emails: [{ label: "Sales", value: "info@regalisexim.com" }],
  phones: [{ label: "Phone / WhatsApp", value: "+91 00000 00000" }],
  whatsappNumber: "",
  whatsappMessage: "Hello Regalis Exim, I would like a quotation for cumin seeds.",
  whatsappButtonTitle: "Chat with us",
  whatsappButtonSubtitle: "Specs & quotation",
  showWhatsappButton: true,
  address: "Unjha, Mehsana District, Gujarat, India",
  businessHours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
  ],
  headerCta: { label: "Request a Quote", href: "/contact" },
  copyright: "© {year} Regalis Exim. All rights reserved.",
  metaTitle: "Regalis Exim | Cumin Seed Exporter from Unjha, India",
  metaDescription:
    "Regalis Exim exports machine-cleaned and Sortex-cleaned cumin seeds (99% and 99.5% purity) from Unjha, Gujarat, shipped FCL or LCL from Mundra Port.",
  ogImage: IMG.hero,
  faviconUrl: "/images/favicon-r.png",
  colorPrimary: "#1f3d2c",
  colorPrimaryDark: "#16301f",
  colorAccent: "#b38b45",
  colorBackground: "#eef3ee",
  announcement: "",
};

let n = 0;
const id = (p: string) => `default-${p}-${++n}`;

function menu(name: string, location: string, position: number, items: [string, string][]): Menu {
  const mid = id("menu");
  return {
    id: mid, name, location, position,
    items: items.map(([label, href], i) => ({ id: id("mi"), menu_id: mid, label, href, position: i, new_tab: false, visible: true })),
  };
}

export const defaultMenus: Menu[] = [
  menu("Main menu", "header", 0, [
    ["Home", "/"], ["Products", "/products"], ["Export Services", "/export-services"],
    ["Shipping Calculator", "/shipping-calculator"], ["Insights", "/insights"], ["FAQs", "/faqs"],
  ]),
  menu("Products", "footer", 1, [
    ["Machine & Sortex-Cleaned Cumin", "/products/machine-sortex-cleaned-cumin-seeds"],
    ["Machine-Cleaned Cumin", "/products/machine-cleaned-cumin-seeds"],
    ["All products", "/products"],
  ]),
  menu("Company", "footer", 2, [
    ["Export Services", "/export-services"], ["Insights", "/insights"], ["FAQs", "/faqs"], ["Contact", "/contact"],
  ]),
  menu("Tools", "footer", 3, [
    ["Shipping Calculator", "/shipping-calculator"], ["Request a Quote", "/contact"],
  ]),
  menu("Footer bottom links", "footer_bottom", 4, []),
];

const specs = (purity: string, cleaning: string) => [
  { label: "Origin", value: "India" },
  { label: "Purity", value: purity },
  { label: "Cleaning", value: cleaning },
  { label: "Packaging", value: "Jute bags, PP bags" },
  { label: "Bag sizes", value: "10 kg, 25 kg, 50 kg" },
  { label: "Shipment", value: "FCL, LCL" },
  { label: "Loading port", value: "Mundra Port, India" },
  { label: "Minimum order", value: "Buyer enquiry" },
];

export const defaultProducts: Product[] = [
  {
    id: id("product"),
    slug: "machine-sortex-cleaned-cumin-seeds",
    category: "Cumin Seeds",
    name: "Machine & Sortex-Cleaned Cumin Seeds",
    badge: "99.5% purity",
    subtitle: "Machine & Sortex cleaned",
    summary:
      "Cumin seeds processed using machine cleaning and Sortex sorting for buyers seeking an enhanced cleaning specification. Confirm final tolerances and inspection requirements before order.",
    description:
      "Our Sortex-cleaned grade goes through mechanical cleaning followed by optical (Sortex) sorting, which removes discoloured seeds and foreign matter that machine cleaning alone can miss. It suits buyers who need a cleaner, more uniform lot for retail packing or demanding markets.\n\nFinal tolerances (admixture, moisture, volatile oil and any residue requirements) and inspection arrangements are agreed with each buyer before the order is confirmed.",
    image_url: IMG.p1,
    specs: specs("99.5%", "Machine & Sortex cleaned"),
    highlights: [
      { label: "Purity", value: "99.5%" },
      { label: "Cleaning", value: "Machine & Sortex cleaned" },
      { label: "Packing", value: "10 / 25 / 50 kg" },
    ],
    position: 0,
    published: true,
  },
  {
    id: id("product"),
    slug: "machine-cleaned-cumin-seeds",
    category: "Cumin Seeds",
    name: "Machine-Cleaned Cumin Seeds",
    badge: "99% purity",
    subtitle: "Machine cleaned",
    summary:
      "Export-oriented whole cumin seeds with machine cleaning. Final specifications and availability are confirmed against each shipment.",
    description:
      "A dependable export grade for importers, wholesalers and spice processors. Seeds are machine cleaned to remove dust, stones, stalks and light foreign matter, then packed to your preferred bag type and size.\n\nSpecifications and availability are confirmed against each shipment before dispatch.",
    image_url: IMG.p2,
    specs: specs("99%", "Machine cleaned"),
    highlights: [
      { label: "Purity", value: "99%" },
      { label: "Cleaning", value: "Machine cleaned" },
      { label: "Packing", value: "10 / 25 / 50 kg" },
    ],
    position: 1,
    published: true,
  },
];

export const defaultPosts: Post[] = [
  {
    id: id("post"),
    slug: "machine-cleaned-vs-sortex-cleaned-cumin",
    title: "Machine-Cleaned vs Sortex-Cleaned Cumin: Which Grade Do You Need?",
    excerpt: "Both grades start from the same seed. The difference is how far the cleaning goes, and that decides where each grade fits best.",
    category: "Products",
    author: "Regalis Exim",
    cover_url: "/images/insight-machine-vs-sortex.jpg",
    published: true,
    published_at: "2026-11-20T09:00:00.000Z",
    content: `Cumin buyers usually choose between two export grades: **machine-cleaned** and **machine & Sortex-cleaned**. Both start from the same raw seed. The difference is how far the cleaning process goes.

## Machine cleaning

Machine cleaning uses sieves, aspirators and gravity separators to remove dust, stones, stalks, broken seeds and light foreign matter. It is the standard export grade for many importers, wholesalers and processors who will clean, grind or blend further at destination.

- Typical purity: **99%**
- Good fit for: bulk trade, grinding, blends

## Sortex (optical) sorting

After machine cleaning, Sortex machines scan the seed stream with cameras and reject discoloured seeds and remaining foreign matter with jets of air. The result is a more uniform lot.

- Typical purity: **99.5%**
- Good fit for: retail packing, demanding markets, buyers with tight admixture limits

## How to choose

Start from your end use and your market's requirements. If you pack for retail shelves or sell into markets with strict inspection, Sortex-cleaned is usually worth it. For grinding and industrial use, machine-cleaned is often enough.

Whichever grade you choose, agree the final tolerances (admixture, moisture, volatile oil and any residue requirements) and inspection arrangements before the order is confirmed.`,
  },
  {
    id: id("post"),
    slug: "why-unjha-is-the-heart-of-indias-cumin-trade",
    title: "Why Unjha Is the Heart of India's Cumin Trade",
    excerpt: "A small town in North Gujarat sits at the centre of the world's cumin supply. Here is why it matters to buyers.",
    category: "Origin",
    author: "Regalis Exim",
    cover_url: "/images/insight-unjha.jpg",
    published: true,
    published_at: "2026-11-12T09:00:00.000Z",
    content: `India is the world's largest producer of cumin, and most of it is grown in **Gujarat and Rajasthan**. At the centre of that trade sits **Unjha**, a town in Mehsana district, North Gujarat.

## A market built around spices

Unjha's agricultural market yard is widely regarded as one of the largest cumin markets in Asia. Farmers, traders, processors and exporters meet here, which makes it the natural place to source, compare and clean cumin at scale.

## The crop calendar

Cumin is a winter (rabi) crop. It is typically sown around November and harvested from February to March, with new-crop arrivals reaching the market from late February onwards. Prices and quality can move with weather during the growing season, so buyers often plan purchases around the new crop.

## Why it matters for buyers

- **Choice:** many lots and qualities in one place
- **Processing:** cleaning and Sortex sorting facilities close to the market
- **Logistics:** a short road journey to Mundra and Kandla ports on the Gujarat coast

Sourcing from Unjha gives export buyers access to the widest range of Indian cumin, close to the ports that ship it.`,
  },
  {
    id: id("post"),
    slug: "shipping-cumin-from-mundra-fcl-vs-lcl",
    title: "Shipping Cumin From Mundra Port: FCL or LCL?",
    excerpt: "Full container or shared container? How order size, cost and timing decide the right way to ship your cumin.",
    category: "Shipping",
    author: "Regalis Exim",
    cover_url: "/images/insight-mundra-fcl-lcl.jpg",
    published: true,
    published_at: "2026-11-05T09:00:00.000Z",
    content: `Mundra Port in Kutch, Gujarat is one of India's largest commercial ports and the natural gateway for cumin sourced from Unjha. When you ship, the first decision is **FCL or LCL**.

## FCL: Full Container Load

You book a whole container (20ft or 40ft) for your cargo.

- Best for larger orders
- Lower cost per tonne at volume
- Sealed at origin, fewer handling points

## LCL: Less than Container Load

Your cargo shares a container with other shippers and is charged by volume (CBM).

- Best for trial orders and smaller volumes
- No need to fill a whole container
- More handling, and usually a longer total transit time because of consolidation

## Planning tips

1. **Check your volume.** Use our [shipping calculator](/shipping-calculator) to estimate bags and containers.
2. **Agree packing early.** Bag type (jute or PP) and size (10, 25 or 50 kg) affect how much fits.
3. **Confirm documents.** Ask about the certificates your destination needs before booking.

Freight rates and transit times change often, so always confirm a current quotation before you commit.`,
  },
];

export const defaultFaqs: Faq[] = [
  ["What cumin grades do you export?", "We export whole cumin seeds in two grades: Machine-Cleaned (99% purity) and Machine & Sortex-Cleaned (99.5% purity). Final specifications are confirmed for each order.", "Products"],
  ["Where is your cumin sourced from?", "Our cumin is sourced from Unjha in North Gujarat, one of India's main cumin trading centres, and is of Indian origin.", "Products"],
  ["What is the difference between machine-cleaned and Sortex-cleaned cumin?", "Machine cleaning removes dust, stones, stalks and light foreign matter. Sortex cleaning adds optical sorting that rejects discoloured seeds and remaining impurities for a more uniform, higher-purity lot.", "Products"],
  ["Can I get a sample before ordering?", "Samples can be arranged on request. Share your company details, required grade and destination, and we will confirm the sample arrangement.", "Ordering"],
  ["What is your minimum order quantity?", "Minimum order quantity depends on the grade, packing and shipment type. Send us an enquiry with your requirement and we will confirm.", "Ordering"],
  ["What packaging options are available?", "We pack in jute bags or PP bags in 10 kg, 25 kg and 50 kg sizes. Private labelling and custom marking can be discussed on enquiry.", "Ordering"],
  ["Which port do you ship from?", "We load from Mundra Port, Gujarat, India.", "Shipping"],
  ["Do you ship FCL and LCL?", "Yes. We ship full container loads (FCL) and less than container loads (LCL), depending on your order size.", "Shipping"],
  ["How much cumin fits in a container?", "As a guide, a 20ft container typically carries around 13–15 MT of bagged cumin and a 40ft high cube around 26–28 MT, depending on bag type and size. Use the shipping calculator for an estimate.", "Shipping"],
  ["Which export documents do you provide?", "Standard export documents include commercial invoice, packing list, bill of lading and certificate of origin. Phytosanitary and other certificates are arranged as required by the destination country.", "Shipping"],
].map(([question, answer, category], i) => ({ id: id("faq"), question, answer, category, position: i, visible: true }));

type PageSeed = { page: Omit<Page, "id">; sections: { type: string; label?: string; visible?: boolean; data: Record<string, any> }[] };

const ctaBlock = {
  type: "cta",
  data: {
    eyebrow: "Work with us",
    title: "Let's Talk Cumin",
    text: "Tell us your grade, volume and destination port. We reply with specifications and a quotation.",
    primaryCta: { label: "Request a Quote", href: "/contact" },
    secondaryCta: { label: "Shipping Calculator", href: "/shipping-calculator" },
    image: IMG.banner,
  },
};

export const defaultPages: PageSeed[] = [
  {
    page: { slug: "", title: "Home", published: true, position: 0, meta_title: "", meta_description: "" },
    sections: [
      {
        type: "hero",
        data: {
          eyebrow: "Exporter · Unjha, Gujarat",
          title: "Premium Indian",
          titleAccent: "Cumin",
          titleEnd: "Seeds",
          subtitle: "Machine & Sortex cleaned · Shipped from Mundra",
          text: "Export-grade whole cumin seeds sourced from Unjha, India's cumin trading hub, cleaned to buyer specification and shipped FCL or LCL from Mundra Port.",
          primaryCta: { label: "Request a Quote", href: "/contact" },
          secondaryCta: { label: "Explore Products", href: "/products" },
          backgroundImage: IMG.heroBg,
          decorImage: "/images/cumin-seed.webp",
          facts: [
            { value: "99.5% Purity", label: "Sortex-cleaned grade" },
            { value: "10–50 kg", label: "Jute & PP bags" },
            { value: "FCL · LCL", label: "From Mundra Port" },
          ],
          cards: [
            {
              eyebrow: "Featured grade",
              title: "Sortex-Cleaned Cumin",
              subtitle: "99.5% purity · Machine & Sortex cleaned",
              text: "Enhanced cleaning for retail packers and demanding markets.",
              tags: "Jute bags, PP bags, 10 / 25 / 50 kg",
              cta: { label: "View specifications", href: "/products/machine-sortex-cleaned-cumin-seeds" },
            },
            {
              eyebrow: "Featured grade",
              title: "Machine-Cleaned Cumin",
              subtitle: "99% purity · Machine cleaned",
              text: "A dependable export grade for importers and processors.",
              tags: "FCL, LCL, Mundra Port",
              cta: { label: "View specifications", href: "/products/machine-cleaned-cumin-seeds" },
            },
          ],
          showScroll: true,
        },
      },
      {
        type: "marquee",
        data: { items: ["Cumin Seeds", "Unjha Origin", "Sortex Cleaned", "99.5% Purity", "Mundra Port", "FCL & LCL", "Jute & PP Bags", "Worldwide Export"].map((text) => ({ text })) },
      },
      {
        type: "about",
        data: {
          eyebrow: "About Regalis Exim",
          title: "Cumin From India's Spice Heartland",
          text: "Regalis Exim is an export company specialised in whole cumin seeds from **Unjha, Gujarat**, a market widely regarded as one of the largest cumin trading centres in Asia.\n\nWe source from the Unjha market, clean each lot to the grade our buyers ask for, pack it to their preference and ship it from **Mundra Port** to importers, packers and spice traders around the world.",
          bullets: [
            { text: "Sourced through the Unjha cumin market in North Gujarat" },
            { text: "Machine-cleaned and Sortex-cleaned grades" },
            { text: "Jute or PP bags in 10, 25 or 50 kg" },
            { text: "FCL and LCL shipments from Mundra Port" },
          ],
          image: IMG.about,
          imageShape: "seed",
          badgeText: "Regalis Exim",
          badgeImage: "/images/r-mark.png",
          reverse: false,
          background: "white",
          buttons: [
            { label: "Our Products", href: "/products", style: "dark" },
            { label: "Export Services", href: "/export-services", style: "gold" },
          ],
        },
      },
      {
        type: "stats",
        data: {
          eyebrow: "From Unjha to the world",
          title: "Regalis Exim at a Glance",
          background: "mint",
          items: [
            { value: "Unjha, Gujarat", label: "Sourcing hub", text: "India's cumin trading centre" },
            { value: "2", label: "Export grades", text: "Machine & Sortex cleaned" },
            { value: "99.5%", label: "Highest purity", text: "Sortex-cleaned grade" },
            { value: "3", label: "Bag sizes", text: "10, 25 and 50 kg" },
          ],
        },
      },
      {
        type: "features",
        data: {
          eyebrow: "What we do",
          title: "From Market Yard to Your Port",
          image: IMG.about,
          theme: "dark",
          columns: "2",
          items: [
            { icon: "cumin", title: "Sourcing", text: "Cumin selected from the Unjha market to match your grade." },
            { icon: "cleaning", title: "Cleaning & Sortex", text: "Machine cleaning with optional Sortex optical sorting." },
            { icon: "sack", title: "Export Packing", text: "Jute or PP bags in 10, 25 or 50 kg, marked to your needs." },
            { icon: "ship", title: "Shipping & Documents", text: "FCL or LCL from Mundra with export paperwork handled." },
          ],
        },
      },
      {
        type: "products",
        data: {
          eyebrow: "Our products",
          title: "Cumin Seeds, Cleaned Two Ways",
          text: "Choose the grade that fits your market, then ask us for specifications and a quotation.",
          layout: "cards",
          limit: 0,
          decor: true,
          cta: { label: "View All Products", href: "/products" },
        },
      },
      {
        type: "process",
        data: {
          eyebrow: "From field to freight",
          title: "Handled With Care at Every Step",
          decorImage: "/images/cumin-seed.webp",
          text: "Follow a lot of cumin from the Unjha market to the vessel at Mundra.",
          steps: [
            { title: "Sourcing", text: "Lots are selected from the Unjha market based on appearance, aroma and the grade you need.", tag: "Unjha · North Gujarat", image: "/images/step-sourcing.jpg" },
            { title: "Cleaning & Sorting", text: "Machine cleaning removes dust, stones and stalks. Sortex sorting removes discoloured seeds for the premium grade.", tag: "Machine · Sortex", image: "/images/step-cleaning.jpg" },
            { title: "Inspection & Packing", text: "Each lot is checked against the agreed specification and packed in jute or PP bags of 10, 25 or 50 kg.", tag: "Checked · Packed · Marked", image: "/images/step-packing.jpg" },
            { title: "Loading at Mundra", text: "Cargo is stuffed into containers and shipped from Mundra Port with the export documents your destination needs.", tag: "FCL · LCL", image: "/images/step-loading.jpg" },
          ],
        },
      },
      {
        type: "banner",
        data: {
          title: "From the Fields of Gujarat to Kitchens Around the World",
          text: "Whole cumin seeds from Unjha, cleaned to specification and shipped from Mundra.",
          image: "/images/banner-cumin-texture.jpg",
          height: "md",
        },
      },
      {
        type: "features",
        data: {
          eyebrow: "Why Regalis Exim",
          title: "A Partner You Can Count On",
          text: "Clear specifications, honest communication and careful packing, from enquiry to arrival.",
          theme: "dark",
          columns: "4",
          items: [
            { icon: "specAward", title: "Specification-Led", text: "Grade, tolerances and inspection agreed in writing before you order." },
            { icon: "chatCheck", title: "Clear Communication", text: "Straight answers on availability, pricing and shipment schedules." },
            { icon: "sacks", title: "Flexible Packing", text: "Jute or PP bags in 10, 25 or 50 kg to suit your market." },
            { icon: "shipFront", title: "Export-Ready", text: "Documents prepared for smooth customs clearance at your port." },
          ],
        },
      },
      {
        type: "testimonials",
        visible: false,
        data: {
          eyebrow: "Buyer feedback",
          title: "What Our Partners Say",
          items: [
            { quote: "Sample testimonial. Replace this with real feedback from one of your buyers, then make this section visible.", name: "Buyer name", company: "Company · Country", rating: 5 },
            { quote: "Sample testimonial. Replace this with real feedback from one of your buyers.", name: "Buyer name", company: "Company · Country", rating: 5 },
            { quote: "Sample testimonial. Replace this with real feedback from one of your buyers.", name: "Buyer name", company: "Company · Country", rating: 5 },
          ],
        },
      },
      {
        type: "insights",
        data: { eyebrow: "Insights", title: "Cumin Knowledge for Buyers", limit: 3, showSearch: false, cta: { label: "Read All Insights", href: "/insights" } },
      },
      ctaBlock,
    ],
  },
  {
    page: { slug: "products", title: "Products", published: true, position: 1, meta_title: "Cumin Seed Products | Regalis Exim", meta_description: "Machine-cleaned (99%) and Machine & Sortex-cleaned (99.5%) whole cumin seeds from India, packed in jute or PP bags." },
    sections: [
      { type: "page_header", data: { eyebrow: "Products", title: "Export-Grade Cumin Seeds", text: "Whole cumin seeds from Unjha, Gujarat in two cleaning grades, packed to order and shipped from Mundra Port.", image: "/images/banner-cumin-texture.jpg" } },
      { type: "products", data: { eyebrow: "Cumin seeds", title: "Choose Your Grade", text: "Final tolerances, inspection and availability are confirmed with each buyer before the order.", layout: "detailed", limit: 0 } },
      {
        type: "features",
        data: {
          eyebrow: "Packing options", title: "Packed the Way Your Market Needs", theme: "light", columns: "3",
          items: [
            { icon: "package", title: "Jute Bags", text: "Traditional, breathable packing preferred by many spice traders." },
            { icon: "tag", title: "PP Bags", text: "Durable woven polypropylene bags, optionally with inner liners." },
            { icon: "scale", title: "10 / 25 / 50 kg", text: "Three bag sizes to suit wholesale, repacking or retail distribution." },
          ],
        },
      },
      ctaBlock,
    ],
  },
  {
    page: { slug: "export-services", title: "Export Services", published: true, position: 2, meta_title: "Export Services | Regalis Exim", meta_description: "Sourcing, cleaning, packing, documentation and shipping of cumin seeds from Unjha via Mundra Port." },
    sections: [
      { type: "page_header", data: { eyebrow: "Export services", title: "One Partner From Sourcing to Shipment", text: "We handle the steps between the Unjha market and your destination port, so you receive the grade you agreed.", image: "/images/banner-cumin-texture.jpg" } },
      {
        type: "features",
        data: {
          eyebrow: "What we handle", title: "Our Export Services", text: "Every order is managed end to end by our team.", theme: "numbered", columns: "3",
          items: [
            { icon: "seed", title: "Sourcing & Procurement", text: "Cumin selected from the Unjha market to match your grade, volume and timing." },
            { icon: "filter", title: "Cleaning to Specification", text: "Machine cleaning, with Sortex optical sorting for the 99.5% grade." },
            { icon: "package", title: "Packing & Marking", text: "Jute or PP bags in 10, 25 or 50 kg with marking to your requirements." },
            { icon: "flask", title: "Quality Checks", text: "Lots checked against the agreed specification. Third-party inspection can be arranged on request." },
            { icon: "document", title: "Export Documentation", text: "Commercial invoice, packing list, certificate of origin and certificates required by your destination." },
            { icon: "ship", title: "Freight & Logistics", text: "FCL and LCL bookings from Mundra Port, coordinated to your schedule." },
          ],
        },
      },
      {
        type: "process",
        data: {
          eyebrow: "How ordering works", title: "From Enquiry to Arrival", text: "A simple four-step process for every order.",
          steps: [
            { title: "Enquiry", text: "Tell us the grade, quantity, packing and destination port you need.", tag: "Share your requirement", image: "/images/step-enquiry.jpg" },
            { title: "Specification & Quote", text: "We confirm specifications, availability, price and shipment timing in writing.", tag: "Agreed in writing", image: "/images/step-specification-quote.jpg" },
            { title: "Processing & Packing", text: "Your lot is cleaned, checked and packed to the agreed specification.", tag: "Cleaned · Checked · Packed", image: "/images/step-processing-packing.jpg" },
            { title: "Shipment & Documents", text: "Cargo is loaded at Mundra and documents are sent for clearance at your port.", tag: "Mundra Port", image: "/images/step-shipment-documents.jpg" },
          ],
        },
      },
      {
        type: "about",
        data: {
          eyebrow: "Mundra Port", title: "Shipping From Gujarat's Gateway Port",
          text: "**Mundra Port** in Kutch, Gujarat is one of India's largest commercial ports, with regular container services to the Middle East, Asia, Europe, Africa and the Americas.\n\nIts location, a short road journey from Unjha, keeps inland transport simple for cumin shipments.",
          bullets: [{ text: "Regular FCL and LCL services worldwide" }, { text: "Short inland haul from Unjha" }, { text: "20ft and 40ft containers" }],
          image: "/images/export-mundra-port.jpg", imageShape: "rounded", reverse: true, background: "mint",
          buttons: [{ label: "Try the Shipping Calculator", href: "/shipping-calculator", style: "dark" }],
        },
      },
      ctaBlock,
    ],
  },
  {
    page: { slug: "shipping-calculator", title: "Shipping Calculator", published: true, position: 3, meta_title: "Cumin Shipping Calculator | Regalis Exim", meta_description: "Estimate bags, containers, transit time and freight for cumin seed shipments from Mundra Port." },
    sections: [
      { type: "page_header", data: { eyebrow: "Shipping calculator", title: "Plan Your Cumin Shipment", text: "Estimate bags, containers and transit time for shipments from Mundra Port.", image: "/images/banner-cumin-texture.jpg" } },
      {
        type: "shipping_calculator",
        data: {
          eyebrow: "Estimate", title: "Shipment Estimator",
          text: "Enter your quantity, packing and destination to get an instant estimate. We confirm exact figures in your quotation.",
          originPort: "Mundra Port, India",
          currency: "USD",
          bagSizes: "10, 25, 50",
          packaging: "Jute bags, PP bags",
          cbmPerTonne: 2.8,
          containers: [
            { name: "20ft container", capacity: 14, note: "Typically 13–15 MT of bagged cumin" },
            { name: "40ft high cube", capacity: 27, note: "Typically 26–28 MT of bagged cumin" },
          ],
          destinations: [
            ["Jebel Ali", "UAE", "4–7 days"], ["Dammam", "Saudi Arabia", "7–10 days"], ["Port Klang", "Malaysia", "10–14 days"],
            ["Singapore", "Singapore", "9–12 days"], ["Chittagong", "Bangladesh", "14–20 days"], ["Shanghai", "China", "16–22 days"],
            ["Mersin", "Turkey", "18–25 days"], ["Rotterdam", "Netherlands", "22–28 days"], ["Hamburg", "Germany", "24–30 days"],
            ["Felixstowe", "United Kingdom", "24–30 days"], ["New York", "USA (East Coast)", "28–35 days"], ["Houston", "USA (Gulf)", "32–40 days"],
            ["Los Angeles", "USA (West Coast)", "30–38 days"], ["Santos", "Brazil", "30–38 days"],
          ].map(([port, country, transit]) => ({ port, country, transit, rate20: 0, rate40: 0, rateLcl: 0 })),
          disclaimer: "Estimates only. Container loads depend on bag type and size; transit times and freight change with carrier, route and season. Your quotation confirms the final figures.",
          cta: { label: "Get an Exact Quote", href: "/contact" },
        },
      },
      { type: "faq", data: { eyebrow: "Shipping FAQs", title: "Shipping Questions", category: "Shipping", limit: 0, groupByCategory: false } },
      ctaBlock,
    ],
  },
  {
    page: { slug: "insights", title: "Insights", published: true, position: 4, meta_title: "Insights | Regalis Exim", meta_description: "Guides on cumin grades, sourcing from Unjha and shipping from Mundra Port." },
    sections: [
      { type: "page_header", data: { eyebrow: "Insights", title: "Cumin Knowledge From the Source", text: "Guides on cumin grades, sourcing and shipping for importers, packers and traders.", image: "/images/banner-cumin-texture.jpg" } },
      { type: "insights", data: { eyebrow: "Latest posts", title: "Read the Latest", limit: 0, showSearch: true } },
      ctaBlock,
    ],
  },
  {
    page: { slug: "faqs", title: "FAQs", published: true, position: 5, meta_title: "FAQs | Regalis Exim", meta_description: "Answers to common questions about our cumin seeds, ordering, packing and shipping." },
    sections: [
      { type: "page_header", data: { eyebrow: "FAQs", title: "Frequently Asked Questions", text: "Everything buyers usually ask about our cumin, ordering and shipping.", image: "/images/banner-cumin-texture.jpg" } },
      { type: "faq", data: { eyebrow: "", title: "", category: "", limit: 0, groupByCategory: true } },
      ctaBlock,
    ],
  },
  {
    page: { slug: "contact", title: "Contact", published: true, position: 6, meta_title: "Contact | Regalis Exim", meta_description: "Request a quotation for cumin seeds from Regalis Exim." },
    sections: [
      { type: "page_header", data: { eyebrow: "Contact", title: "Request a Quote", text: "Tell us what you need and we will reply with specifications and a quotation.", image: "/images/banner-cumin-texture.jpg" } },
      { type: "contact", data: { eyebrow: "Get in touch", title: "Send Us Your Requirement", text: "Share the grade, quantity, packing and destination port. The more detail you give, the faster we can quote.", showDetails: true, submitLabel: "Send Enquiry", successMessage: "Thank you. Your enquiry has been received and we will reply soon." } },
    ],
  },
];

/** Default pages with generated ids, used for the read-only fallback. */
export const fallbackPages: { page: Page; sections: Section[] }[] = defaultPages.map((p) => {
  const pid = id("page");
  return {
    page: { ...p.page, id: pid },
    sections: p.sections.map((s, i) => ({ id: id("section"), page_id: pid, type: s.type, label: s.label ?? null, position: i, visible: s.visible ?? true, data: s.data })),
  };
});
