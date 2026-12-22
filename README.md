# CUSAT Union Website

Landing page built from the design specification v0.2.0 (Next.js App Router, Tailwind v4, Framer Motion, Phosphor icons; Anton + Archivo type, floating dark navigation, dark statistics band).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Edit content (no code changes needed)

| File | Controls |
|---|---|
| `content/stats.json` | Statistics band (`value`, `decimals`, `suffix`, label, caption) |
| `content/updates.json` | Latest Updates, interventions (`type: "intervention"`), and upcoming events (`type: "event"` with a future ISO date) |
| `content/services.json` | Quick-link tiles (icon names must exist in `src/components/Icon.tsx`) |
| `content/site.json` | Hero text and buttons, banner, footer tagline, social links |

The theme toggle follows the system preference by default and remembers a manual choice in the browser. The homepage shows an empty state in the upcoming-events strip when no future-dated event is listed.

## Replace before launch

- `public/images/logo-mark.svg` (navigation), `logo-white.svg` (footer) and `logo.svg`: official logo
- `public/images/hero-group.svg`: real group photo (WebP, ~1600px wide); update the path in `site.json`
- `public/images/campus.svg`: real campus photo
- Sample numbers in `stats.json` (open item D-02), the wordmark in `src/lib/nav.ts` (D-10), sample updates, social URLs and the Malayalam headline in `site.json`

Links such as `/about` or `/services/requests` open a "coming soon" page (`src/app/[...slug]`) until the real pages exist.
