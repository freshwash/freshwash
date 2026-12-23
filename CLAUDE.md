# Fresh Wash site: rules for Claude Code

Client site for Fresh Wash, an exterior services company in Oakland County, MI.
Built and maintained by createdbykujo. Hosted on GitHub Pages from this repo.

## Rule #1: keep the existing design
Don't redesign, restyle, swap fonts or colors, or restructure the layout unless Kujo asks.
Content and function changes only. If a change seems to need a design change, stop and ask.

## How to work
- Plan first. List every file and section you'll touch, then wait for approval before editing.
- The client requirements below are the scope. If something isn't in them, ask before adding it.
- Never invent content: no reviews, ratings, stats, testimonials, prices, guarantees, or service claims.
  If copy needs a fact you don't have, leave a `TODO(kujo):` comment and say so in your summary.
- No reviews, ratings, or testimonials on the site until real ones exist.
- Only use images Kujo has added to the repo. Every image gets real, specific alt text.
- Comment any code you write or change.
- Preview locally before calling anything done: `node server.js` (port 3000) or `npx serve .`, then open the
  localhost link. Check desktop and mobile widths.

## Client requirements (Dec 2026)

### Services: these four, in this order
1. Pressure washing (patio and siding cleaning fold in here)
2. Landscaping
3. Junk removal
4. Permanent lighting

Service descriptions stay general on purpose, so customers get in touch to ask. Don't add surface lists,
specifics, or claims.

### Remove trash bin cleaning everywhere
Services section, hero and section copy, FAQ, `<title>`, meta description, Open Graph and
Twitter tags, image alt text, and any structured data. Search the whole repo for "bin" to catch leftovers.

### Quotes: Jobber (on hold)
- Jobber is on hold. Keep the current quote page (`quote.html`: call/text and email) working as is until Kujo
  says otherwise. The setup notes below are for later.
- When it goes ahead, the preferred setup is the embed on the quote page, with the site's own header and intro kept
  around it. Jobber's code comes from Settings > Requests and Bookings > More actions (...) > Share links > Copy code.
  It renders an iframe.
- Fallback: point every "Get a quote" button at Jobber's hosted form link (same menu, Copy link).
- Every quote button on the site must go to the same place. No dead or duplicate quote paths.
- When a Jobber form goes in, update `privacy.html` (what the form collects) before it ships.

### Photos
- Job photos the site uses live in `imgs/`. Ask Kujo which service a photo shows if the filename doesn't say.
- Unused job photos live outside the repo, in the `freshwash-photos` folder next to it (`../freshwash-photos/`),
  so they can't be committed by accident. Ask Kujo before adding any of them to `imgs/`.
- Strip all metadata (especially GPS) and resize to 1600px on the long edge before committing any photo.

## Hosting: GitHub Pages
- Don't create `_headers` or `_redirects`. Those are Cloudflare-only and GitHub Pages ignores them.
- Pushing to `main` publishes the live site. Only push after Kujo approves.
- This repo is public, so this file is too. Keep it free of private details, credentials, and internal notes.
- If the site later moves to Cloudflare Pages with a CSP in `_headers`, allow Jobber's iframe domain in `frame-src`.
- GitHub Pages can't set response headers (HSTS, CSP, nosniff, Referrer-Policy, Permissions-Policy, framing).
  The referrer policy is set with a `<meta>` tag on each page instead. Full security headers need the Cloudflare Pages move.
- robots.txt only works at the host root (freshwash.github.io/robots.txt), which this repo doesn't serve, so don't add
  one here. Search engines are allowed by default; sitemap.xml gets submitted in Search Console.
- `404.html` is served at any missing path, so every link and asset in it uses a full URL.

## Design system
- Colors: --blue #1a6bff (primary: buttons, borders, icons), --blue-text #1a5fe0 (small blue text: section labels,
  card links), --blue-dark #0f4bbf (hover), --mint #00d6a1 (accent; CTA on dark bg),
  --gray-100 → --gray-900, --dark #0d1117
- Text gray: --gray-500 #696f7b for body text on light backgrounds (WCAG AA); --gray-400 #8b93a3 only on the dark CTA band
- Fonts: Outfit 700/800 for headings and labels; DM Sans for body (self-hosted in `fonts/`, OFL)
- Logo: `imgs/logo-on-light.png` in the header (48px tall; its layout box stays 38px so the nav height doesn't change)
  and footer (40px). `imgs/logo-on-dark.png` is for dark backgrounds. Favicons and the apple-touch icon are in `imgs/`.
  `preview.jpg` (the link-preview image) is the logo on navy. Don't re-encode the logo files.
- Shape: 16px card radius (--radius), 100px pill buttons, 14px icon tiles
- Shadows: --shadow at rest, --shadow-lg on hover
- Sections: 80px/48px padding → 60px/24px under 768px; 900px max content width;
  backgrounds alternate white / gray-100; final CTA on --dark
- Section header: uppercase blue .section-label (3px tracking) + Outfit 800 .section-title
- Cards: gray-100 bg, 2px transparent border → blue border + white bg + 4px lift on hover; keyboard focus uses the hover look
- Service icon tiles (bg / icon): Pressure Washing #dbeafe / #1a6bff, Landscaping #d1fae5 / #059669,
  Junk Removal var(--gray-200) / var(--gray-700), Permanent Lighting #fef3c7 / #d97706
- Icons: inline Feather/Lucide-style outline SVG, 24px, stroke-width 2
- One breakpoint: 768px
