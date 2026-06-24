# THE ISMA

THE ISMA is a Next.js storefront for a UK-based beauty brand selling skincare,
haircare, body care, and personal care essentials.

## What is included

- App Router pages for home, shop, product detail, checkout, about, contact,
  FAQ, delivery, returns, privacy, and terms.
- Client-side cart with local browser persistence.
- Product filtering, sorting, quick view, wishlist UI states, and order summary.
- Front-end checkout and contact email handoff flows.
- Tailwind CSS styling with reusable layout, commerce, and UI components.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the storefront.

## Verification

```bash
npm run lint
npm run build
```

## GitHub Pages

This repo includes a GitHub Actions workflow for GitHub Pages. In GitHub, open
Settings -> Pages and set the source to GitHub Actions. Pushes to `main` will
build a static export and deploy it to:

```text
https://uzwal999.github.io/theismademosite/
```
