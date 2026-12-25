# Honeymoon

I built Honeymoon as a fictional Lana Del Rey merch shop for my frontend portfolio. It started with a store I would have liked to browse as a fan. I used Next.js App Router, React and TypeScript to build the full shopping flow, from browsing the catalog to revisiting a receipt after a simulated checkout.

## Try it

[Storefront](https://honeymoon-shop.netlify.app/) · [Guided demo](https://honeymoon-shop.netlify.app/demo) · [Case study](docs/case-study.md)

The demo takes you through filtering the catalog, choosing a size, recovering from a declined test payment and reopening the receipt in Orders.

## Design

I used warm ivory, burgundy and muted pink to give the shop the feel of a small collector’s store. Bodoni Moda sets the tone in headings, and DM Sans keeps prices, filters and forms easy to scan. I kept the product photos consistent across clothing, accessories and vinyl so they work together in the same grid.

On phones, the filters fold away so products appear sooner. On wider screens, the filters stay visible above the grid. Product pages show unavailable sizes alongside the available ones, and the size guide updates its measurements when you pick a size.

## How it works

- I put search, sorting, sizes and genders in the URL so a filtered view can be shared or restored when returning from a product page.
- The cart stores product IDs, variants and quantities in local storage. Language and currency preferences live in cookies, and the same cart works in English and Spanish.
- The simulated checkout supports Visa, Apple Pay and PayPal. It includes a declined-payment path and creates a receipt in the browser after a successful test order. Orders can be searched by number or product, and available variants can be added back to the cart. Card fields are kept out of the stored receipt.

## Project structure

- Route folders in `app/` keep each page next to its route-specific components.
- `app/_catalog/` holds product data, translations, sizing and the shared product grid.
- `app/_components/`, `app/_lib/` and `app/_styles/` hold shared UI, language and currency logic, and site styles.
- `tests/` covers the shopping flow and accessibility in Playwright.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The guided demo runs as soon as the app starts.

## Checks

```sh
npm run lint
npm run build
npm run typecheck
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production build on port 3217 and tests the shopping flow in desktop and mobile browser contexts. Axe checks cover the welcome dialog, catalog, checkout and payment review. Pull requests run these checks and retain Playwright artifacts on failure. [GitHub Actions workflow](.github/workflows/checks.yml)
