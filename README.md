# T.STUDIO Barbershop — Cape Coral, FL

A single-page site for T.STUDIO Barbershop at 3724 Del Prado Blvd S, Unit 3,
Cape Coral, FL 33904.

Plain static HTML, CSS and one small JS file — no build step, no dependencies.
Fonts are self-hosted in `assets/fonts`.

```
index.html          the page
og.html             the 1200x630 social card, rendered at that exact size
assets/css/site.css  all styling
assets/js/site.js    header state, reveal, parallax, live open/closed status
assets/logo.svg      the emblem
assets/fonts/        Bodoni Moda + Manrope
site.webmanifest     PWA metadata
```

## Live

https://kauanvilela2011-svg.github.io/tstudio-barbershop/

Deployed by GitHub Actions (`.github/workflows/pages.yml`) on every push to `main`.

## Notes on the content

The source listing supplied the address, hours, category, star ratings and the
"good to know" amenities only. It contained no service prices, no review text and
a redacted phone number, so:

- service names describe ordinary barbering work and no prices are stated;
- no review quotations are reproduced anywhere on the page;
- the phone number appears as a `tel:` link wherever it is referenced.
