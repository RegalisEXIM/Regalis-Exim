export type Link = { label: string; href: string };
export type KV = { label: string; value: string };

export type SiteSettings = {
  siteName: string;
  siteNameAccent?: string;
  logoUrl?: string;
  logoSubtext?: string;
  tagline?: string;
  footerAbout?: string;
  emails: { label?: string; value: string }[];
  phones: { label?: string; value: string }[];
  whatsappNumber?: string;
  whatsappMessage?: string;
  whatsappButtonTitle?: string;
  whatsappButtonSubtitle?: string;
  showWhatsappButton?: boolean;
  address?: string;
  businessHours?: string;
  socials: { label: string; href: string }[];
  headerCta?: Link;
  copyright?: string;
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  faviconUrl?: string;
  colorPrimary?: string;
  colorPrimaryDark?: string;
  colorAccent?: string;
  colorBackground?: string;
  announcement?: string;
};

export type Menu = { id: string; name: string; location: string; position: number; items: MenuItem[] };
export type MenuItem = {
  id: string;
  menu_id: string;
  label: string;
  href: string;
  position: number;
  new_tab: boolean;
  visible: boolean;
};

export type Page = {
  id: string;
  slug: string;
  title: string;
  meta_title?: string | null;
  meta_description?: string | null;
  published: boolean;
  position: number;
};

export type Section = {
  id: string;
  page_id: string;
  type: string;
  label?: string | null;
  position: number;
  visible: boolean;
  data: Record<string, any>;
};

export type Product = {
  id: string;
  slug: string;
  category?: string | null;
  name: string;
  badge?: string | null;
  subtitle?: string | null;
  summary?: string | null;
  description?: string | null;
  image_url?: string | null;
  specs: KV[];
  highlights: KV[];
  position: number;
  published: boolean;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt?: string | null;
  content?: string | null;
  cover_url?: string | null;
  category?: string | null;
  author?: string | null;
  published: boolean;
  published_at: string;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  category?: string | null;
  position: number;
  visible: boolean;
};

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  country?: string | null;
  product?: string | null;
  quantity?: string | null;
  message?: string | null;
  source?: string | null;
  is_read: boolean;
  created_at: string;
};
