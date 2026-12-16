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
- Only use images Kujo has added to the repo. Every image gets real, specific alt text.
- Comment any code you write or change.
- Preview locally before calling anything done: `npx serve .` then open the localhost link.
  Check desktop and mobile widths.

## Client requirements (Dec 2026)

### Services: these four, in this order
1. Pressure washing (patio and siding cleaning fold in here; confirm the full surface list with Kujo)
2. Landscaping
3. Junk removal
4. Permanent lighting

### Remove trash bin cleaning everywhere
Services section, hero and section copy, FAQ, `<title>`, meta description, Open Graph and
Twitter tags, image alt text, and any structured data. Search the whole repo for "bin" to catch leftovers.

### Quotes are moving to Jobber
- Until Kujo provides Jobber's embed code or link, keep the current quote flow working as is.
- When he does, the preferred setup is the embed on the quote page, with the site's own header and intro kept around it.
  Jobber's code comes from Settings > Requests and Bookings > More actions (...) > Share links > Copy code.
  It renders an iframe.
- Fallback: point every "Get a quote" button at Jobber's hosted form link (same menu, Copy link).
- Every quote button on the site must go to the same place. No dead or duplicate quote paths.

### Photos
The owner is sending new job photos. Use them for the services and before/after sections once they're in
`assets/`. Ask Kujo which service each photo shows if the filename doesn't say.

## Known issues to fix (Dec 2026 audit)
- Nav "Socials" link points to `#contact`, but no element has that ID.
- Service "Learn more" links point back to `#services` instead of anywhere useful.
- The header and footer show the plain text "freshwash" where a logo belongs.
- Before/after modal close buttons (x) have no accessible label. Add `aria-label`.
- No phone or email anywhere on the site. Add once Kujo provides them (`TODO(kujo)` until then).
- The "5★ Avg. Rating" stat has no source. Don't keep or add rating claims without real reviews
  behind them. Ask Kujo before removing or changing it.

## Hosting: GitHub Pages
- Don't create `_headers` or `_redirects`. Those are Cloudflare-only and GitHub Pages ignores them.
- Pushing to `main` publishes the live site. Only push after Kujo approves.
- This repo is public, so this file is too. Keep it free of private details, credentials, and internal notes.
- If the site later moves to Cloudflare Pages with a CSP in `_headers`, allow Jobber's iframe domain in `frame-src`.

## Design system
TODO (first session): read the CSS and fill this section in with the colors, fonts, spacing, and
component patterns the site already uses, so later sessions stick to them.
Show Kujo the summary before saving it. Don't change any styles while doing this.
