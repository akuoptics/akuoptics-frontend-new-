# Aku Optics website

Next.js (App Router) + Tailwind CSS v4. A redesign of akuoptics.co.uk: the content of every page matches the live site; the design follows the animated homepage hero. Every page has a light and a dark theme.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Pages

The page structure and wording come from the **Aku Optics website prototype** (`Aku Optics - Website Prototype.zip`). The audit and legal pages are kept from the live site.

| Route | What it is |
| --- | --- |
| `/` | Hero film, marquee, then the prototype home: stats, the problem, platform, recalls, whole practice, AI, beyond the patient file, switching, pricing, FAQ |
| `/platform`, `/recalls`, `/ai`, `/pricing`, `/switching` | Main product pages |
| `/features/diary`, `/features/clinical-records`, `/features/dispensing-epos`, `/for/independent-groups` | Feature pages (shared template: `components/feature-page.tsx`) |
| `/optical-practice-management-software` | Overview page for search |
| `/compare`, `/compare/[slug]` | Comparison index and one page per competitor (data: `content/competitors.json`) |
| `/guides`, `/guides/[slug]`, `/blog`, `/blog/[slug]` | Articles (data: `content/articles.json`) |
| `/about`, `/security`, `/sitemap` | Company pages and the human-readable site map |
| `/audit`, `/privacy`, `/terms`, `/cookies` | Kept from the live site |
| `/sitemap.xml`, `/api/lead` | Search engine site map; audit form endpoint (see below) |

Every page's address, title, description, search keyword and breadcrumb live in **`content/pages.ts`**. Metadata, breadcrumbs, `/sitemap` and `/sitemap.xml` are generated from it, so add new pages there too.

## Where things live

- `app/fonts.ts` + `app/fonts/`: the brand typefaces, self-hosted from the brand pack (Hanken Grotesk 400–800, IBM Plex Mono 400–600). Headings use 700, card titles 600, body 400, per the brand book; Plex Mono appears only inside the product mock-ups.
- `app/globals.css`: colour tokens for both themes (`:root` = light, `[data-theme='dark']` = dark) and the shared styles (`.display-*`, `.eyebrow` pill labels, `.btn-primary`/`.btn-secondary` for page bodies, `.btn-gold`/`.btn-ghost` for the hero and dark panels, `.card`, `.panel` inset sections, `.stage` product backdrops, `.page-hero`, `.night` panels, `.aurora` clouds, `.screen` frames).
- `components/ui.tsx`: building blocks used by every page: `PageShell`, `SectionHeading`, `Button`, `Screen`, `FeatureCard`, `CheckList`, `CtaBand`, `Aurora`.
- `components/site.ts`: links, navigation, footer columns, and copy shared between pages (the £249 inclusions, the guarantee).
- `components/panels.tsx`: the product illustrations (dashboard, recall sequence, phone call, diary statuses).
- `components/header.tsx`, `components/footer.tsx`, `components/mobile-dock.tsx` (phone-only Start free trial / Book a demo bar).
- `components/audit/*`: estimator and lead form.
- `components/hero-film/*`: the animated hero. Edit its text in `hero-content.ts`.
- Fonts: Hanken Grotesk and IBM Plex Mono, loaded once in `app/layout.tsx`.
- The theme is set before first paint by the script in `app/layout.tsx`. `components/theme-toggle.tsx` switches it.

## Audit form delivery

`/api/lead` forwards each request as JSON to the URL in the `LEAD_WEBHOOK_URL` environment variable (Zapier, Make, Slack, a CRM intake URL…). **Until that is set, the form shows its "That did not send… email us" message** rather than pretending it worked.

```bash
# .env.local
LEAD_WEBHOOK_URL=https://hooks.example.com/your-endpoint
```

## SEO and mobile

- **Per-page metadata** comes from `content/pages.ts` via `pageMetadata(path)`: title (kept under ~60 characters), description (trimmed to ~155), canonical link, Open Graph and Twitter/X cards. New pages: add them to the registry and call `pageMetadata` in the page.
- **Sharing cards**: `app/og/route.tsx` draws a 1200×630 card per page (`/og?title=…&eyebrow=…`) in Hanken Grotesk (font files in `app/og/`, SIL Open Font License).
- **Structured data**: `components/structured-data.tsx` (Organization, WebSite, SoftwareApplication with the £249 price) on home, pricing and the overview page; breadcrumbs, FAQs and articles add their own.
- **Search files**: `app/robots.ts` (`/robots.txt`), `app/sitemap.ts` (`/sitemap.xml`, from the registry), `app/manifest.ts` (home-screen install) with icons in `public/icons/`.
- **Phones**: browser bar colour follows light/dark (`viewport` in `app/layout.tsx`), Apple home-screen icon, and text colours meet the WCAG contrast ratio.
