# AGENTS.md — NextReps website

Guidance for any agent or developer working in this repository. Read this before changing anything.

## Project

- This repo is the static website for **NextReps** at https://nextreps.app/ (GitHub Pages, custom domain). Plain HTML/CSS/JS, no build step.
- NextReps is a calm iOS gym log **for beginners only** (and people returning after a break). Tagline: **“Log it. Lift it. Next rep.”**
- The app is in **beta on TestFlight**: https://testflight.apple.com/join/G5X8vWtJ — this is the primary CTA everywhere.
- **Do not state or imply a launch date.** Do not invent pricing, features, testimonials, download counts or medical claims.
- **Faceless brand:** no founder photos, no personal socials, no “about the maker” framing. Contact is support@nextreps.app. Official brand profiles are Instagram @nextreps.app, TikTok @nextreps.app, and YouTube @nextrepsapp.
- Support page: /support/ · Privacy page: /privacy/ (NextReps was previously presented as ForgeTrainer — do not link to old ForgeTrainer URLs; point privacy links to /privacy/).

## Design — match the app exactly

- Dark near-black background (`#070908`), bright green primary (`#00e065`), white bold headings, grey secondary text (`#a7b0aa`).
- Rounded cards and pills everywhere (cards ~24px radius, buttons fully pill-shaped).
- Primary buttons: bright green background with **near-black text** (`#04150a`). Never green text on a green button, never white text on the green. Ghost/secondary buttons: transparent, white text, subtle border.
- Logo: `assets/nextreps-logo.svg` (green three-line mark on dark rounded square). Use it in the header brand on every page. Do not substitute another logo or a plain dot.
- App screenshots (`assets/screenshot-starter.jpg`, `assets/screenshot-progress.jpg`) go in rounded phone-like cards with a subtle border and shadow. Homepage hero uses the starter screenshot; money/guide page heroes use the progress screenshot.
- Calm and simple: generous spacing, one clear CTA per section, no clutter, no stock-photo hero diagonals, no gold/brass palette (that was the old design).
- Shared styles live in `css/site.css`. Change design there first and apply consistently; do not add per-page inline style blocks or appended `<style>` after `</html>`.

## Header, nav, footer, breadcrumbs — continuity

- Every page has **one** header, **one** footer, and **nothing after the footer** (no content, sections or stray markup after `</footer>`; scripts/styles belong in `<head>` or before `</body>`).
- Same header menu, same order, on every page:
  **Home · Guides · About · Join Beta**
  (`/`, `/guides/`, `/about/`, TestFlight link). Join Beta is the green pill CTA. No scattered extra options.
- Same footer on every page: NextReps logo and name with “Log it. Lift it. Next Rep.” underneath, a Contact section with support@nextreps.app and social icons, and plain text link columns for beginner guides, other NextReps pages, Support, and Privacy.
- Breadcrumbs on every page except the homepage, consistent format: `Home › Page name`.
- No email address floating in the header or hero. Contact email belongs in page body (support/privacy) and the footer.
- The standard header and footer are written directly into every page's HTML, with the four header menu items listed above. If you edit a page's header/footer HTML, update every page to match the standard above. Keep the shared analytics script `js/analytics.js` on every page.

## SEO — preserve, do not break

- **Preserve all existing URLs, page content, titles, meta descriptions, canonicals, Open Graph tags, JSON-LD schema (including BreadcrumbList and FAQPage), internal links and `sitemap.xml` entries.** Redesigns change presentation, not SEO content.
- New pages: add to `sitemap.xml` and `llms.txt`, give them canonical/OG metadata and BreadcrumbList schema, and link them internally.
- Keep internal links pointing to nextreps.app paths (e.g. `/privacy/`, `/support/`), never to old ForgeTrainer or github.io URLs.
- Do not change App Store / TestFlight URLs unless explicitly instructed.

## Before every commit — check

1. **Buttons:** every `.btn`, `.button`, CTA link and nav Join Beta pill has visible near-black text on green (check money pages and prose CTAs, not just the homepage — link-colour rules have overridden button text before).
2. **Footer order:** one footer, at the end, with no content after it; one header; menu order matches the standard above; breadcrumbs present and consistent.
3. **Mobile:** view each changed page at a mobile width (~390–540px). No horizontal overflow, nav wraps cleanly, hero copy comes before the screenshot, CTAs are full-width and tappable, tables scroll within their card.
4. **Links and images:** no broken internal links, no broken images, no old ForgeTrainer links, no email in header/hero.
5. **All pages:** if you change shared CSS/JS, spot-check at minimum the homepage, a money page (e.g. /beginner-gym-app/), a guide, /support/ and /privacy/.

## GitHub Pages caching

- Deploys are fast, but the CDN caches CSS/JS/HTML for several minutes. After committing, **wait and reload** before concluding a change did not work; verify on the live site (https://nextreps.app/), not just the repo.
- Cache can briefly serve a mix of old and new files (e.g. new HTML with old CSS). Re-check after a few minutes before making further “fixes”.
- Avoid cache-busting query strings in committed HTML; let the CDN expire naturally.

## Founder / about page (agreed 2026-12-26)

This section supersedes the earlier "no about the maker framing" line above.

- `/about/` is the founder page for **Ashish Gupta**. Approved story: trained for about four months, stopped (no clear direction, no easy schedule to follow, tried many workout apps), then restarted as a beginner. He works full-time as a developer and builds NextReps alongside his job.
- Still **faceless**: no founder photo, no personal social accounts, no personal-brand framing. Only NextReps brand profiles (Instagram @nextreps.app, TikTok @nextreps.app, YouTube @nextrepsapp) in links and Organization `sameAs` schema.
- The about page carries Person (Ashish Gupta) + Organization schema, app screenshots and the TestFlight CTA. Keep it in `sitemap.xml` and `llms.txt`, and keep the sitewide About menu/footer link.
- Homepage stays app-first: TestFlight is the primary CTA, screenshots stay prominent, and the maker note links to `/about/`.
- Current TestFlight link used on the site: https://testflight.apple.com/join/G5X8vWtJ
