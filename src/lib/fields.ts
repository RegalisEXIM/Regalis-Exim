// Field schema used by the admin's generic form builder.
export type BaseField = { name: string; label: string; help?: string; placeholder?: string };
export type Field =
  | (BaseField & { type: "text" | "textarea" | "markdown" | "image" | "url" | "number" | "color" | "boolean" | "icon" | "link" })
  | (BaseField & { type: "select"; options: { value: string; label: string }[] })
  | (BaseField & { type: "list"; fields: Field[]; itemLabel?: string; titleField?: string });

export const ICONS = [
  "seed", "leaf", "sprout", "ship", "container", "globe", "shield", "check", "badge", "package", "scale",
  "truck", "document", "sparkle", "factory", "handshake", "clock", "phone", "mail", "pin", "whatsapp",
  "filter", "flask", "anchor", "chart", "star", "users", "calculator", "search", "warehouse", "tag",
] as const;

const cta = (name: string, label: string): Field => ({ name, label, type: "link" });

export type SectionDef = { label: string; description: string; fields: Field[]; defaults: Record<string, any> };

export const SECTION_TYPES: Record<string, SectionDef> = {
  hero: {
    label: "Hero (big opening banner)",
    description: "Large banner with headline, buttons, quick facts and a featured product card.",
    fields: [
      { name: "eyebrow", label: "Small text above headline", type: "text" },
      { name: "title", label: "Headline (line 1)", type: "text" },
      { name: "titleAccent", label: "Headline highlighted words (gold)", type: "text" },
      { name: "titleEnd", label: "Headline (line 2)", type: "text" },
      { name: "subtitle", label: "Subtitle (gold, uppercase)", type: "text" },
      { name: "text", label: "Opening text", type: "textarea" },
      cta("primaryCta", "Primary button"),
      cta("secondaryCta", "Secondary button"),
      { name: "backgroundImage", label: "Background image", type: "image" },
      { name: "decorImage", label: "Floating seed image around the featured card (leave empty to hide)", type: "image" },
      { name: "facts", label: "Quick facts", type: "list", titleField: "value", fields: [
        { name: "value", label: "Value", type: "text" },
        { name: "label", label: "Label", type: "text" },
      ] },
      { name: "cards", label: "Featured cards (slider on the right)", type: "list", titleField: "title", fields: [
        { name: "eyebrow", label: "Small label", type: "text" },
        { name: "title", label: "Title", type: "text" },
        { name: "subtitle", label: "Subtitle (gold)", type: "text" },
        { name: "text", label: "Text", type: "textarea" },
        { name: "tags", label: "Tags (comma separated)", type: "text" },
        cta("cta", "Button"),
      ] },
      { name: "showScroll", label: "Show 'Scroll' indicator", type: "boolean" },
    ],
    defaults: { title: "Headline", facts: [], cards: [], showScroll: true },
  },
  marquee: {
    label: "Scrolling ribbon",
    description: "Gold ribbon with words scrolling across the screen.",
    fields: [{ name: "items", label: "Words", type: "list", titleField: "text", fields: [{ name: "text", label: "Text", type: "text" }] }],
    defaults: { items: [{ text: "Cumin seeds" }] },
  },
  about: {
    label: "Image + text (about)",
    description: "Image on one side, heading, paragraphs, checklist and buttons on the other.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Paragraphs", type: "markdown" },
      { name: "bullets", label: "Checklist", type: "list", titleField: "text", fields: [{ name: "text", label: "Text", type: "text" }] },
      { name: "image", label: "Image", type: "image" },
      { name: "imageShape", label: "Image shape", type: "select", options: [
        { value: "seed", label: "Cumin leaf (cut bands)" }, { value: "rounded", label: "Rounded corners" }, { value: "arch", label: "Arch" },
      ] },
      { name: "badgeText", label: "Round badge text on image (optional)", type: "text" },
      { name: "badgeImage", label: "Round badge logo (optional, shown above the text)", type: "image" },
      { name: "reverse", label: "Image on the right", type: "boolean" },
      { name: "background", label: "Background", type: "select", options: [
        { value: "white", label: "White" }, { value: "mint", label: "Soft mint" }, { value: "dark", label: "Dark green" },
      ] },
      { name: "buttons", label: "Buttons", type: "list", titleField: "label", fields: [
        { name: "label", label: "Label", type: "text" }, { name: "href", label: "Link", type: "url" },
        { name: "style", label: "Style", type: "select", options: [{ value: "dark", label: "Dark" }, { value: "gold", label: "Gold" }, { value: "outline", label: "Outline" }] },
      ] },
    ],
    defaults: { title: "Heading", bullets: [], buttons: [], imageShape: "rounded", background: "white" },
  },
  stats: {
    label: "Numbers / key facts",
    description: "A row of highlighted figures.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "items", label: "Figures", type: "list", titleField: "value", fields: [
        { name: "value", label: "Figure", type: "text" }, { name: "label", label: "Label", type: "text" }, { name: "text", label: "Small text", type: "text" },
      ] },
      { name: "background", label: "Background", type: "select", options: [{ value: "mint", label: "Soft mint" }, { value: "white", label: "White" }, { value: "dark", label: "Dark green" }] },
    ],
    defaults: { items: [], background: "mint" },
  },
  features: {
    label: "Feature cards",
    description: "Cards with icon, title and text. Optional image on the left.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "image", label: "Side image (optional)", type: "image" },
      { name: "theme", label: "Style", type: "select", options: [
        { value: "dark", label: "Dark green" }, { value: "light", label: "Light" }, { value: "numbered", label: "Light, numbered" },
      ] },
      { name: "columns", label: "Cards per row", type: "select", options: [{ value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }] },
      { name: "items", label: "Cards", type: "list", titleField: "title", fields: [
        { name: "icon", label: "Icon", type: "icon" }, { name: "iconImage", label: "Icon image (optional, replaces the icon)", type: "image" }, { name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" },
        { name: "href", label: "Link (optional)", type: "url" },
      ] },
    ],
    defaults: { theme: "dark", columns: "4", items: [] },
  },
  products: {
    label: "Products",
    description: "Shows products from the Products list (manage them under Products).",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "layout", label: "Layout", type: "select", options: [{ value: "cards", label: "Cards" }, { value: "detailed", label: "Detailed with specifications" }] },
      { name: "limit", label: "How many to show (0 = all)", type: "number" },
      { name: "decor", label: "Show scattered cumin seed decoration (card layout)", type: "boolean" },
      { name: "decorImage", label: "Decoration seed image (optional)", type: "image" },
      cta("cta", "Button under the list"),
    ],
    defaults: { layout: "cards", limit: 0, decor: true },
  },
  process: {
    label: "Process steps",
    description: "Numbered steps with a slider panel.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "decorImage", label: "Floating seed image on the step panel (leave empty to hide)", type: "image" },
      { name: "steps", label: "Steps", type: "list", titleField: "title", fields: [
        { name: "title", label: "Title", type: "text" }, { name: "text", label: "Text", type: "textarea" },
        { name: "tag", label: "Small tag line", type: "text" }, { name: "image", label: "Image", type: "image" },
      ] },
    ],
    defaults: { steps: [] },
  },
  banner: {
    label: "Image banner",
    description: "Full-width image with a centred headline.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Headline", type: "text" },
      { name: "text", label: "Text", type: "textarea" },
      { name: "image", label: "Image", type: "image" },
      { name: "height", label: "Height", type: "select", options: [{ value: "md", label: "Medium" }, { value: "lg", label: "Large" }] },
    ],
    defaults: { height: "md" },
  },
  testimonials: {
    label: "Testimonials",
    description: "Customer quotes in a slider.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "items", label: "Quotes", type: "list", titleField: "name", fields: [
        { name: "quote", label: "Quote", type: "textarea" }, { name: "name", label: "Name", type: "text" },
        { name: "company", label: "Company / country", type: "text" }, { name: "rating", label: "Stars (1-5)", type: "number" },
      ] },
    ],
    defaults: { items: [] },
  },
  gallery: {
    label: "Photo gallery",
    description: "Mosaic of photos.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "images", label: "Photos", type: "list", titleField: "caption", fields: [
        { name: "image", label: "Image", type: "image" }, { name: "caption", label: "Caption", type: "text" },
      ] },
    ],
    defaults: { images: [] },
  },
  insights: {
    label: "Latest insights",
    description: "Latest articles from Insights (manage them under Insights).",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "limit", label: "How many to show (0 = all)", type: "number" },
      { name: "showSearch", label: "Show search box", type: "boolean" },
      cta("cta", "Button under the list"),
    ],
    defaults: { limit: 3, showSearch: false },
  },
  cta: {
    label: "Call to action",
    description: "Rounded banner with heading, sub text and buttons.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Sub text", type: "textarea" },
      cta("primaryCta", "Primary button"),
      cta("secondaryCta", "Secondary button"),
      { name: "image", label: "Background image", type: "image" },
    ],
    defaults: {},
  },
  page_header: {
    label: "Page header",
    description: "Heading banner at the top of inner pages.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Text", type: "textarea" },
      { name: "image", label: "Background image", type: "image" },
    ],
    defaults: {},
  },
  faq: {
    label: "FAQs",
    description: "Questions and answers from the FAQs list (manage them under FAQs).",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "category", label: "Only show this category (leave empty for all)", type: "text" },
      { name: "limit", label: "How many to show (0 = all)", type: "number" },
      { name: "groupByCategory", label: "Group by category", type: "boolean" },
    ],
    defaults: { limit: 0, groupByCategory: true },
  },
  shipping_calculator: {
    label: "Shipping calculator",
    description: "Interactive calculator for bags, containers, transit time and indicative freight.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "originPort", label: "Origin port", type: "text" },
      { name: "currency", label: "Currency symbol", type: "text" },
      { name: "bagSizes", label: "Bag sizes (kg, comma separated)", type: "text" },
      { name: "packaging", label: "Packaging types (comma separated)", type: "text" },
      { name: "cbmPerTonne", label: "Volume per tonne for LCL (CBM)", type: "number", help: "Used to estimate LCL volume." },
      { name: "containers", label: "Container types", type: "list", titleField: "name", fields: [
        { name: "name", label: "Name", type: "text" },
        { name: "capacity", label: "Typical cumin load (MT)", type: "number" },
        { name: "note", label: "Note", type: "text" },
      ] },
      { name: "destinations", label: "Destinations", type: "list", titleField: "port", fields: [
        { name: "port", label: "Port", type: "text" }, { name: "country", label: "Country / region", type: "text" },
        { name: "transit", label: "Transit time (e.g. 18-22 days)", type: "text" },
        { name: "rate20", label: "Indicative freight per 20ft (0 = on request)", type: "number" },
        { name: "rate40", label: "Indicative freight per 40ft (0 = on request)", type: "number" },
        { name: "rateLcl", label: "Indicative LCL rate per CBM (0 = on request)", type: "number" },
      ] },
      { name: "disclaimer", label: "Disclaimer", type: "textarea" },
      cta("cta", "Button under the result"),
    ],
    defaults: { containers: [], destinations: [], currency: "USD", bagSizes: "10, 25, 50" },
  },
  rich_text: {
    label: "Text block",
    description: "Free text with headings, lists and links (Markdown).",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "body", label: "Content", type: "markdown" },
      { name: "align", label: "Alignment", type: "select", options: [{ value: "left", label: "Left" }, { value: "center", label: "Centre" }] },
      { name: "background", label: "Background", type: "select", options: [{ value: "white", label: "White" }, { value: "mint", label: "Soft mint" }] },
    ],
    defaults: { align: "left", background: "white" },
  },
  contact: {
    label: "Contact / enquiry form",
    description: "Contact details plus an enquiry form. Submissions appear under Enquiries.",
    fields: [
      { name: "eyebrow", label: "Small heading", type: "text" },
      { name: "title", label: "Heading", type: "text" },
      { name: "text", label: "Intro text", type: "textarea" },
      { name: "showDetails", label: "Show email / phone / address", type: "boolean" },
      { name: "submitLabel", label: "Button text", type: "text" },
      { name: "successMessage", label: "Message after sending", type: "text" },
    ],
    defaults: { showDetails: true, submitLabel: "Send enquiry" },
  },
};
