# Regalis Exim — website + admin panel

Next.js 15 (App Router) website for **Regalis Exim**, a cumin seed exporter from Unjha, Gujarat shipping via Mundra Port, with a full admin panel. Data lives in **Supabase** (free tier) and the site deploys to **Vercel**.

**Public pages:** Home, Products (+ a detail page for each product), Export Services, Shipping Calculator, Insights (+ article pages), FAQs, Contact.

**Admin panel (`/admin`):** you can change everything on the site from here:

| Area | What you can change |
| --- | --- |
| Site settings | Website name, logo, favicon, tagline, announcement bar, header button, emails, phone numbers, address, business hours, WhatsApp button, social links, footer text, copyright, SEO title/description/share image, brand colours |
| Menus | Header menu, footer columns, footer bottom links. Add, rename, reorder, hide links, or create new menus |
| Pages & sections | Create, rename, hide or delete pages. Each page is built from sections (hero, scrolling ribbon, image + text, numbers, feature cards, products, process steps, image banner, testimonials, gallery, latest insights, call to action, page header, FAQs, shipping calculator, text block, contact form). Add, edit, reorder, duplicate, hide or delete any section |
| Products | Add, edit, reorder, hide or delete products, with specifications and highlights |
| Insights | Write, edit, publish or unpublish articles (Markdown) |
| FAQs | Add, edit, categorise, reorder, hide or delete questions |
| Enquiries | Read contact-form submissions, mark them read, reply by email, delete |
| Media library | Upload images (stored in Supabase Storage) and reuse them anywhere |

---

## 1. Run it on your computer (localhost)

You need **Node.js 18.18 or newer** (Node 20 or 22 recommended).

### Step 1: create the Supabase project (free)

1. Go to [supabase.com](https://supabase.com), sign in and click **New project**. Pick the **Free** plan, any name (e.g. `regalis-exim`), set a database password and a region close to you (e.g. Mumbai).
2. When it's ready, open **SQL Editor → New query**, paste the whole contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**. This creates all tables and a public `media` storage bucket for images. Running it again is safe.
3. Open **Project Settings → API** (or **API Keys**) and copy:
   - the **Project URL** (looks like `https://abcd1234.supabase.co`)
   - the **service_role** key (or, on newer projects, a **secret** key starting with `sb_secret_`). Keep this one private: it is only used on the server and never sent to the browser.

### Step 2: create your `.env` file

Copy `.env.example` to `.env` in the project folder and fill it in:

```bash
ADMIN_EMAIL=you@yourcompany.com
ADMIN_PASSWORD=a-long-strong-password
AUTH_SECRET=paste-a-long-random-string-here
NEXT_PUBLIC_SUPABASE_URL=https://abcd1234.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-or-secret-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Generate `AUTH_SECRET` with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 3: install and start

```bash
npm install
npm run dev
```

Open <http://localhost:3000> for the website and <http://localhost:3000/admin> for the admin panel.

### Step 4: load the starter content

1. Sign in at `/admin` with the email and password from your `.env`.
2. On the **Dashboard**, click **Load default content**. This copies all the starter pages, sections, menus, both cumin products, three articles and the FAQs into your database.
3. Now edit anything you like. Changes show on the website straight away (refresh the page).

> Until you load the default content (or if Supabase isn't connected yet), the website shows the same starter content read-only, so it never looks empty.

---

## 2. Deploy to Vercel

1. Push this folder to your GitHub repository (e.g. `RegalisEXIM/Regalis-Exim`).
2. In [Vercel](https://vercel.com) click **Add New → Project**, import the repository. The framework is detected as Next.js; keep the default build settings.
3. Under **Environment Variables**, add the same variables as your `.env`:
   `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL` (set this to your live address, e.g. `https://www.regalisexim.com`).
4. Click **Deploy**. If you later change an environment variable, redeploy for it to take effect.
5. To use your own domain: Vercel project → **Settings → Domains**.

You can use the same Supabase project for localhost and Vercel. Content you edit locally then appears on the live site too.

---

## 3. Staying on free plans

- **Supabase free tier:** 500 MB database and 1 GB file storage are far more than this site needs. Free projects are **paused after about a week with no activity**; normal website traffic keeps it active. If it does pause, click **Restore** in the Supabase dashboard (the site shows the starter content until then).
- **Images:** uploads are limited to 5 MB each. Compress large photos (e.g. with squoosh.app) before uploading; around 200–400 KB per image is ideal.
- **Vercel Hobby plan:** pages are cached and only rebuilt when you save something in the admin panel, so the site uses very few function calls. Images are served as-is (no paid image optimisation).

---

## 4. Before you go live: checklist

- [ ] **Site settings:** replace the placeholder phone number (`+91 00000 00000`) and check the email address (`info@regalisexim.com`).
- [ ] **Site settings → WhatsApp:** enter your WhatsApp number (digits with country code, e.g. `919876543210`). The floating button only shows once a number is set.
- [ ] **Site settings → Social links:** replace the `#` links or remove them.
- [ ] **Photos:** the starter images are generated placeholder textures. Upload real photos of your cumin, facility and packing and pick them in each section, product and article.
- [ ] **Shipping calculator** (Pages → Shipping Calculator → Shipping calculator section): container loads and transit times are typical estimates; freight rates are set to 0, which shows "Quoted on request". Enter indicative rates if you want them shown.
- [ ] **Testimonials** on the home page are hidden and contain sample text. Add real buyer feedback before showing that section.
- [ ] Review all wording, especially any claims about certifications, which the starter content deliberately avoids.

---

## 5. How it works (for developers)

```
src/
  app/
    (site)/              public website (catch-all page renders sections from the DB)
    admin/               admin panel (login, dashboard, editors) + server actions (actions.ts)
    api/admin/           image upload + media list (admin only)
  components/
    site/sections/       one component per section type
    admin/SchemaForm.tsx generic form builder used by every editor
  lib/
    fields.ts            section types and their editable fields
    admin-schemas.ts     fields for settings, products, articles, FAQs, pages, menus
    defaults.ts          starter content (used for seeding and as a fallback)
    data.ts              cached reads for the public site
supabase/schema.sql      database schema, RLS and storage bucket
```

- **Security:** Row Level Security is enabled on every table with no public policies. All reads and writes go through the Next.js server using the service-role key, which never reaches the browser. `/admin` is protected by middleware plus a check inside every server action and API route. The session is a signed, HTTP-only cookie (7 days).
- **Adding a new section type:** add its fields to `SECTION_TYPES` in `src/lib/fields.ts`, create a component in `src/components/site/sections/`, and add a `case` in `src/components/site/SectionRenderer.tsx`. The admin form is generated automatically.
- **Caching:** public data is cached with the `content` tag and refreshed whenever the admin saves something.

Scripts: `npm run dev`, `npm run build`, `npm start`, `npm run typecheck`.
