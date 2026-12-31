# Swyom Sanjog — Portfolio

Personal portfolio of **Swyom Sanjog** (`P. Swyom Sanjog`) built with React 19, TypeScript, Vite and Tailwind CSS v4.
Every route (`/`, `/about/`, `/projects/<id>/`) and the custom `404.html` page are prerendered to static HTML at build time with unique SEO tags and JSON-LD structured data, then hydrated.
Deployed to GitHub Pages under `/swyom-sanjog-portfolio/`.

## Development

```bash
npm install
npm run dev      # http://localhost:3000/swyom-sanjog-portfolio/
npm run lint     # strict TypeScript type-check
npm run build    # production build into dist/ (bundle, then prerender)
npm run preview  # serve dist/ locally
npm run deploy   # build + publish dist/ to GitHub Pages
```

## Updating content

- All text, projects, services, skills and certificates live in `src/data/portfolioData.ts`.
- Project images: add `<name>-640.webp` and `<name>-1200.webp` (8:5) to `public/assets/projects/`.
- Certificates: add `<name>.webp` and a 560px-wide `<name>-560.webp` to `public/assets/certificates/`.
- Tech icons: `public/assets/tech/<icon>.svg`.
- Blog posts load from DEV.to automatically.

## Structure

```
public/            static files, copied to dist/ as they are
scripts/           prerender step used by `npm run build`
src/
  components/
    layout/        header, footer
    sections/      one file per page section
    dialogs/       project, certificate and resume dialogs
    ui/            shared building blocks
  data/            portfolio content
  hooks/  lib/     active section, DEV.to posts, contact form, asset URLs
```

## Design system

Colours, type sizes and radii are tokens in the `@theme` block of `src/index.css`: `canvas` (60%, page
background), `graphite` and `raised` (30%, bands, cards and panels) and `brand` (10%, actions and active
states). `.section-band` gives a section the graphite background with the diagonal cut from the logo.

## SEO

Already in place: descriptive title/meta description, canonical URL, Open Graph + X/Twitter
share cards (`public/assets/og-image.jpg`), `ProfilePage`/`Person` structured data (JSON-LD),
`public/sitemap.xml`, a web manifest, prerendered HTML that works without JavaScript, and display-sized
WebP images for fast loading.

After each `npm run deploy`:

1. In [Google Search Console](https://search.google.com/search-console) (property
   `https://swyom.github.io/swyom-sanjog-portfolio/`, already verified), open **Sitemaps** and
   submit `sitemap.xml`, then use **URL Inspection → Request indexing** on the home page.
2. Update `LAST_MODIFIED` in `src/data/site.ts`, `scripts/prerender.mjs`, and `public/sitemap.xml` when content changes. (`npm run build` automatically regenerates `dist/sitemap.xml` with all 9 canonical URLs.)
3. Check share previews with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
   and validate structured data with the [Rich Results Test](https://search.google.com/test/rich-results).
4. Link to the portfolio from your GitHub profile README, LinkedIn "Website" field, X bio and
   DEV.to profile — backlinks from your own profiles are the fastest way to get indexed.

Note: `robots.txt` only works at a domain root, so a project page under `/swyom-sanjog-portfolio/`
can't have one; submit the sitemap through Search Console instead.
