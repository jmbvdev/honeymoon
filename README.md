# Honeymoon

An independent, unofficial Lana Del Rey fan project built with Next.js App Router, React and TypeScript. Products and prices are fictional. Checkout clears the local cart without collecting personal details, taking payment or sending orders.

## Run locally

Use Node.js 22 or newer and npm. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000).

## Checks

Run `npm run lint`, `npm run build` and `npm run typecheck`. After building, run `npx playwright install chromium` and `npm run test:e2e`. To use installed Chrome instead, set `BROWSER_CHANNEL=chrome`. Playwright starts the production app on port 3217 and uses isolated desktop and mobile contexts.

## Design and credits

The [A24 Shop](https://shop.a24films.com/) inspired the browsing structure. The shop has separate departments for clothing, accessories and fictional vinyl editions. The mobile grid keeps prices visible, and size buttons expose sold-out variants. Edit products and EUR prices in `app/catalog.ts`. Only item IDs, variants and quantities persist in local storage.

Bodoni Moda and DM Sans are self-hosted through Fontsource under the SIL Open Font License. The flamingo cover and merchandise mockups in `app/images` were generated for this project with OpenAI image generation. Pinterest references informed the palette and styling. No pin images or official album artwork are included.

The creator supplied the portrait on the About page. The storefront follows the browser’s Spanish or English preference by default. Header options store language and currency in cookies. Prices default to euros. USD uses a fixed demo rate of €1 = $1.10. Cart item identifiers are shared across languages.
