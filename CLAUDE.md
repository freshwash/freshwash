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

## Design system (December 2026, colors from the logo)
- Everything is in `style.css`: tokens at the top, shared pieces, homepage sections, inner pages, breakpoints.
- Colors: --navy #101d33, --navy-light #22365a, --green #92b84e (fills, text on navy), --green-dark #4c6a1c (small
  green text on white), --tint #eef3e4, --body #46505f (body text on light backgrounds). Green never carries white text.
- Fonts, self-hosted in `fonts/` (OFL): Barlow Condensed 800 italic, uppercase, for big headings; DM Sans for the rest.
- Flat and square: 4px button corners, no shadows, no gradients except the dark fade behind text on photos.
- No icon tiles, emojis, pill badges or small labels above headings. Use a real job photo, or solid color until there is one.
- Before and after photos sit side by side, labeled, with nothing to open. No drag slider: the shots don't line up.
- Buttons: `.btn` (green) and `.btn--navy` on green. Every quote button goes to `quote.html`.
- Nav and footer are the same on every page; change them on all five. `404.html` uses full URLs.
- Logo: `imgs/logo-on-light.png` in the header (48px tall), `imgs/logo-on-dark.png` in the navy footer. Favicons are in
  `imgs/`. `preview.jpg` is the link-preview image. Don't re-encode the logo files.
- Photos: pages load the `-800.webp` copies; the full JPG opens when a gallery photo is clicked.
- Breakpoints: 1000px, 768px, 480px
