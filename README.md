# T.STUDIO Barbershop — Cape Coral, FL

A single-page site for T.STUDIO Barbershop at 3724 Del Prado Blvd S, Unit 3,
Cape Coral, FL 33904.

Plain static HTML, CSS and one small JS file — no build step, no dependencies.
Fonts are self-hosted in `assets/fonts`.

```
index.html          the page
og.html             1200x630 social card, screenshotted to assets/og-image.png
assets/css/site.css  all styling
assets/js/site.js    header state, reveal, parallax, live open/closed status
assets/logo.svg      the emblem, with the wordmark
assets/mark.svg      emblem without the wordmark, for the 48px header slot
assets/og-image.png  rendered from og.html by .github/workflows/og-image.yml
assets/fonts/        Bodoni Moda + Manrope
site.webmanifest     PWA metadata
```

## Live

https://kauanvilela2011-svg.github.io/tstudio-barbershop/

Deployed by GitHub Actions (`.github/workflows/pages.yml`) on every push to `main`.

## Notes on the content

The source listing supplied the address, hours, category, star ratings and the
"good to know" amenities only. It contained no service prices, no review text and
a phone number that was redacted in the brief (`[PHONE_...]`), so:

- service names describe ordinary barbering work and no prices are stated;
- no review quotations are reproduced anywhere on the page, and the ratings are
  shown as the listing states them, labelled as Yelp ratings;
- no phone number is printed or dialled: a `tel:` link built from a redacted
  value would dial nothing, and inventing one for a real business is worse. The
  calls to action point at Google Maps directions and the Yelp listing instead.

If the shop's real number is added, restore the `tel:` links and put the
`"telephone"` field back into the JSON-LD block in `index.html`.
