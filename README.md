# portfolio-site

Personal site of **Tejas Davande**, Backend Developer (Node.js · NestJS · AWS) in Mumbai.

**Live:** https://tejasdavande.vercel.app

## Why it's built this way

The previous site was a single long page, so search engines saw one URL for everything. This one has a page per topic plus a real case study per project, so each one can be indexed and linked on its own:

| Page | URL |
|---|---|
| Home | `/` |
| About | `/about` |
| Experience | `/experience` |
| Projects | `/projects` |
| Case studies | `/projects/<slug>` (one per project) |
| Skills | `/skills` |
| Contact | `/contact` |

## Tech stack

- [Astro 7](https://astro.build): static HTML output, about 5 KB of JavaScript per page
- Self-hosted variable fonts (Inter, Space Grotesk) and inline SVG icons: no render-blocking third-party CSS
- Content collections: project case studies are Markdown files with a typed frontmatter schema
- Deployed on Vercel, with Vercel Web Analytics and optional Google Analytics 4

## SEO and discoverability

- Per-page `<title>`, meta description, canonical URL, Open Graph and Twitter tags
- JSON-LD on every page: `Person` (with `sameAs` to LinkedIn and GitHub), `WebSite`, `ProfilePage` / `AboutPage` / `ContactPage` / `CollectionPage`, `BreadcrumbList`, and `SoftwareSourceCode` / `CreativeWork` for projects
- `sitemap-index.xml` via `@astrojs/sitemap`
- `robots.txt` that explicitly allows search and AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, …)
- `llms.txt`: a plain-text summary of the profile, experience and projects for LLM-based search
- Clean URLs without trailing slashes (`build.format: 'file'` plus Vercel `cleanUrls`)

## Running locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + static build into dist/
npm run preview   # serve dist/
```

Requires Node 22.12+.

## Environment variables

All are optional. Set them in Vercel → Project → Settings → Environment Variables.

| Variable | What it does |
|---|---|
| `SITE_URL` | Public URL used for canonicals, sitemap, robots.txt and llms.txt. Defaults to `https://tejasdavande.vercel.app`. Set it when a custom domain is added. |
| `PUBLIC_GA_MEASUREMENT_ID` | GA4 id (`G-…`). When set, GA loads after the page is interactive and tracks resume downloads, email clicks and outbound GitHub/LinkedIn clicks as events. |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag verification code |
| `PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools HTML-tag verification code |

## Editing content

| What | Where |
|---|---|
| Name, summary, links, metrics, experience, skills, smaller projects | `src/data/profile.ts` |
| Project case studies | `src/content/projects/*.md`, one file per project. The filename is the URL slug. |
| Resume PDF | `public/Tejas_Davande_Resume.pdf` (keep the filename) |
| Social preview image | `public/og-image.png` (1200×630) |

Log every content change in [CONTENT_UPDATES.md](CONTENT_UPDATES.md).

## License

Code is MIT-licensed. The text, resume and images are personal content and are not covered by the license.
