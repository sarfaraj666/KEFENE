# Kefene

A frontend-only fashion storefront built with React, TypeScript, Vite and Tailwind. Use Node 22.12+ or Node 24+.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check and generate `dist/`. Run `npm run preview -- --host 127.0.0.1 --port 5180` to serve that build. For static hosting, rewrite unknown routes to index.html so product links and browser refreshes work.

## Customisation

- Edit products, sizes, prices and swatches in src/store.tsx. Prices are whole rupees.
- Local AI-generated campaign and catalogue images are in public. Each product has two views in one photographed colour. Alternate shades are order options represented by swatches.
- Edit navigation, social destinations and contact forms in src/main.tsx. The social destinations currently open the platforms' homepages.
- Adjust motion in src/motion.ts and layout in src/styles.css.
- The bag and wishlist use localStorage. Contact, checkout and newsletter forms validate locally and send nothing. Use sample values only.

## Browser checks

With the production preview running on port 5180, install Playwright locally with `npm install --no-save playwright` and run `node smoke.cjs` on a machine with Edge installed. The script uses an isolated browser profile and writes desktop and mobile screenshots to the current directory.


## Runway

The homepage and /runway share six looks. Run node runway-test.cjs alongside the preview for the additional browser checks. The six WebP assets were sourced from the asset URLs referenced in the supplied Try the Look project. Confirm commercial use rights before publishing. The additional twelve catalogue entries use demo names and INR prices. Their images are cropped and full views of the same outfit. No Shopify connection is used.
