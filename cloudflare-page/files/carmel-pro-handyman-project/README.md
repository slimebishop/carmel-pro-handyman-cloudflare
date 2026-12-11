# Carmel Pro Handyman

Static site, Tailwind compiled at build time (no CDN script on the live pages).

    public/            <- what gets deployed (HTML + assets/styles.css)
    src/input.css      <- color tokens (CSS variables) + base styles
    tailwind.config.js <- maps the tokens to Tailwind class names

## Change a color
Edit the variable in `src/input.css`, then:

    npm install     # first time only
    npm run build   # rewrites public/assets/styles.css

## Cloudflare Pages
Option A (drag and drop): upload the contents of `public/` (or the deploy zip).
Option B (Git): Framework preset "None", build command `npm run build`,
build output directory `public`. Commit `public/assets/styles.css` or let the
build create it.

Add or rename classes in the HTML? Re-run `npm run build` so Tailwind generates them.
