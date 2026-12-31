# The Thread's Theory: storefront design

Front-end preview of the online store for The Thread's Theory, Bespoke darjee, Noida.
Next.js 16 (App Router), React 19, Tailwind CSS 4, Motion.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

- `src/lib/products.ts`: products, prices, sizes and measurement guides (sample data)
- `src/lib/brand.ts`: address, phones, WhatsApp, email, Instagram
- `src/app/globals.css`: brand colours and shared styles
- `public/brand`: logo SVGs (full, mark, wordmark; white and black)
- `public/images`: photos taken from the client's own Instagram posts and reels

## What is real and what is not

There is no backend. Bag, wishlist and the last order are kept in the browser's localStorage, and checkout takes no payment.
Prices, sizes, product names and product details are samples until the client supplies the real ones.

## Preview link

Every push to `main` publishes a static copy to GitHub Pages (`.github/workflows/pages.yml`). `GITHUB_PAGES=true npm run build` makes the same copy locally in `out/`.
