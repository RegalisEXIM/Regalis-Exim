import type { Field } from "./fields";

export const SETTINGS_FIELDS: Field[] = [
  { name: "siteName", label: "Website name", type: "text", help: "Shown in the logo and browser tab." },
  { name: "siteNameAccent", label: "Second word of the name (shown in gold)", type: "text" },
  { name: "logoUrl", label: "Logo image", type: "image" },
  { name: "logoSubtext", label: "Small text under the logo", type: "text" },
  { name: "faviconUrl", label: "Browser tab icon (favicon)", type: "image" },
  { name: "tagline", label: "Tagline", type: "text" },
  { name: "announcement", label: "Announcement bar (top of every page, leave empty to hide)", type: "text" },
  { name: "headerCta", label: "Header button", type: "link" },
  { name: "emails", label: "Email addresses", type: "list", titleField: "value", fields: [
    { name: "label", label: "Label (e.g. Sales)", type: "text" }, { name: "value", label: "Email", type: "text" },
  ] },
  { name: "phones", label: "Phone numbers", type: "list", titleField: "value", fields: [
    { name: "label", label: "Label (e.g. Phone / WhatsApp)", type: "text" }, { name: "value", label: "Number", type: "text" },
  ] },
  { name: "address", label: "Address", type: "textarea" },
  { name: "businessHours", label: "Business hours", type: "text" },
  { name: "showWhatsappButton", label: "Show floating WhatsApp button", type: "boolean" },
  { name: "whatsappNumber", label: "WhatsApp number (with country code, e.g. 919876543210)", type: "text" },
  { name: "whatsappMessage", label: "WhatsApp pre-filled message", type: "text" },
  { name: "whatsappButtonTitle", label: "WhatsApp button title", type: "text" },
  { name: "whatsappButtonSubtitle", label: "WhatsApp button small text", type: "text" },
  { name: "socials", label: "Social media links", type: "list", titleField: "label", fields: [
    { name: "label", label: "Name (e.g. LinkedIn)", type: "text" }, { name: "href", label: "Link", type: "url" },
  ] },
  { name: "footerAbout", label: "Footer description", type: "textarea" },
  { name: "copyright", label: "Copyright line ({year} = current year)", type: "text" },
  { name: "metaTitle", label: "SEO title (home page / default)", type: "text" },
  { name: "metaDescription", label: "SEO description", type: "textarea" },
  { name: "ogImage", label: "Social sharing image", type: "image" },
  { name: "colorPrimary", label: "Main colour (green)", type: "color" },
  { name: "colorPrimaryDark", label: "Main colour, darker", type: "color" },
  { name: "colorAccent", label: "Accent colour (gold)", type: "color" },
  { name: "colorBackground", label: "Soft background colour", type: "color" },
];

export const SETTINGS_GROUPS: { title: string; fields: string[] }[] = [
  { title: "Brand", fields: ["siteName", "siteNameAccent", "logoUrl", "logoSubtext", "faviconUrl", "tagline", "announcement", "headerCta"] },
  { title: "Contact details", fields: ["emails", "phones", "address", "businessHours"] },
  { title: "WhatsApp", fields: ["showWhatsappButton", "whatsappNumber", "whatsappMessage", "whatsappButtonTitle", "whatsappButtonSubtitle"] },
  { title: "Footer & social", fields: ["socials", "footerAbout", "copyright"] },
  { title: "SEO", fields: ["metaTitle", "metaDescription", "ogImage"] },
  { title: "Colours", fields: ["colorPrimary", "colorPrimaryDark", "colorAccent", "colorBackground"] },
];

export const PRODUCT_FIELDS: Field[] = [
  { name: "name", label: "Product name", type: "text" },
  { name: "slug", label: "URL slug", type: "text", help: "Used in the address: /products/your-slug. Leave empty to create from the name." },
  { name: "category", label: "Category", type: "text" },
  { name: "badge", label: "Badge (e.g. 99.5% purity)", type: "text" },
  { name: "subtitle", label: "Subtitle (e.g. Machine & Sortex cleaned)", type: "text" },
  { name: "summary", label: "Short description", type: "textarea" },
  { name: "description", label: "Full description (product page)", type: "markdown" },
  { name: "image_url", label: "Image", type: "image" },
  { name: "specs", label: "Product specifications", type: "list", titleField: "label", fields: [
    { name: "label", label: "Label", type: "text" }, { name: "value", label: "Value", type: "text" },
  ] },
  { name: "highlights", label: "Key highlights (shown on cards, up to 3)", type: "list", titleField: "label", fields: [
    { name: "label", label: "Label", type: "text" }, { name: "value", label: "Value", type: "text" },
  ] },
  { name: "published", label: "Published (visible on the website)", type: "boolean" },
];

export const POST_FIELDS: Field[] = [
  { name: "title", label: "Title", type: "text" },
  { name: "slug", label: "URL slug", type: "text", help: "Used in the address: /insights/your-slug. Leave empty to create from the title." },
  { name: "category", label: "Category", type: "text" },
  { name: "author", label: "Author", type: "text" },
  { name: "excerpt", label: "Short summary", type: "textarea" },
  { name: "cover_url", label: "Cover image", type: "image" },
  { name: "content", label: "Article", type: "markdown" },
  { name: "published_at", label: "Publish date (YYYY-MM-DD)", type: "text" },
  { name: "published", label: "Published (visible on the website)", type: "boolean" },
];

export const FAQ_FIELDS: Field[] = [
  { name: "question", label: "Question", type: "text" },
  { name: "answer", label: "Answer", type: "markdown" },
  { name: "category", label: "Category (e.g. Products, Ordering, Shipping)", type: "text" },
  { name: "visible", label: "Visible on the website", type: "boolean" },
];

export const PAGE_FIELDS: Field[] = [
  { name: "title", label: "Page title", type: "text" },
  { name: "slug", label: "URL slug", type: "text", help: "The address of the page, e.g. about-us becomes /about-us. The home page has an empty slug." },
  { name: "meta_title", label: "SEO title (optional)", type: "text" },
  { name: "meta_description", label: "SEO description (optional)", type: "textarea" },
  { name: "published", label: "Published (visible on the website)", type: "boolean" },
];

export const MENU_FIELDS: Field[] = [
  { name: "name", label: "Menu name (shown as the column heading in the footer)", type: "text" },
  { name: "location", label: "Where it appears", type: "select", options: [
    { value: "header", label: "Header (main navigation)" },
    { value: "footer", label: "Footer column" },
    { value: "footer_bottom", label: "Footer bottom links" },
  ] },
  { name: "items", label: "Links", type: "list", titleField: "label", fields: [
    { name: "label", label: "Label", type: "text" },
    { name: "href", label: "Link (e.g. /products or https://...)", type: "url" },
    { name: "new_tab", label: "Open in new tab", type: "boolean" },
    { name: "visible", label: "Visible", type: "boolean" },
  ] },
];
