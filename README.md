# bedsizes

Informational mattress and bed-size lookup. Inches and centimetres. No shop, no cart, no affiliates.

GitHub is the source of truth. Hook the repo to Vercel after merge; this project is a static Next.js App Router export.

## Pages

- `/` — US size chart
- `/queen-mattress-dimensions` — 60×80 in
- `/twin-bed-dimensions` — 38×75 in
- `/twin-xl-mattress-dimensions` — 38×80 in
- `/full-mattress-dimensions` — 53×75 in
- `/king-mattress-dimensions` — 76×80 in
- `/california-king-mattress-dimensions` — 72×84 in
- `/short-queen-mattress-size` — 60×75 in
- `/rv-mattress-sizes`
- `/crib-mattress-size` — 16 CFR 1241 minimum
- `/us-vs-uk-eu-mattress-sizes` — UK king ≠ US king
- `/sheet-fit` — queen sheets on 60×80; not on 160×200
- `/king-vs-california-king`

`sitemap.xml` and `robots.txt` are generated at build time.

## Canonicals

Set `NEXT_PUBLIC_SITE_URL` to the production origin (no trailing slash), for example `https://bedsizes.example.com`. If it is unset, the build uses `https://$VERCEL_URL`.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
```

Output is static HTML in `out/` (`output: "export"`).

## Sources (do not invent inches)

- US named sizes: [Better Sleep Council](https://bettersleep.org/mattress-sizes/) (ISPA)
- Manufacturer check: [Tempur-Pedic TEMPUR-Cloud measurements](https://www.tempurpedic.com/shop-mattresses/tempur-cloud-mattress/v/3882/)
- Crib minimum: [16 CFR Part 1241](https://www.ecfr.gov/current/title-16/chapter-II/subchapter-B/part-1241) / ASTM F2933
- Crib interior: [CPSC full-size cribs](https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Full-Size-Baby-Cribs)
- UK: [National Bed Federation](https://www.bedfed.org.uk/directory/product-search/finished-products/)
- EU/IKEA: [IKEA Switzerland mattress sizes](https://www.ikea.com/ch/en/customer-service/knowledge/articles/43ee8e12-92db-4f57-bfcc-c6ebg37fbbd7.html)
- RV / short queen: [Lippert](https://www.lippert.com/blog/rv-mattress-sizes)
- Pocket depth: [IKEA DVALA](https://www.ikea.com/ph/en/p/dvala-fitted-sheet-gray-20621249/) (10 in / 26 cm); Brooklinen Luxe Core listing 16 in

Centimetres on US sizes are `inches × 2.54`. UK/EU sizes are published in centimetres; inches there are conversions.
