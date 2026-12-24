# Honeymoon

An independent, unofficial Lana Del Rey fan project built with Next.js App Router, React and TypeScript. Products and prices are fictional. Checkout clears the local cart without collecting personal details, taking payment or sending orders.

## Run locally

Use Node.js 22 or newer and npm. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000).

## Checks

Run `npm run lint`, `npm run build` and `npm run typecheck`. After building, run `npx playwright install chromium` and `npm run test:e2e`. To use installed Chrome instead, set `BROWSER_CHANNEL=chrome`. Playwright starts the production app on port 3217 and uses isolated desktop and mobile contexts.

## Design and credits

The [A24 Shop](https://shop.a24films.com/) inspired the browsing structure. The shop has separate departments for clothing, accessories and fictional vinyl editions. The mobile grid keeps prices visible, and size buttons expose sold-out variants. Edit products and EUR prices in `app/catalog.ts`. Only item IDs, variants and quantities persist in local storage.

Bodoni Moda and DM Sans are self-hosted through Fontsource under the SIL Open Font License. The flamingo cover and merchandise mockups in `app/images` were generated for this project with OpenAI image generation. Pinterest references informed the palette and styling. No pin images or official album artwork are included.

The creator supplied the portrait on the About page. The storefront follows the browser’s Spanish or English preference by default. Header options store language and currency in cookies. Spanish defaults to EUR and English to USD. Manual currency preferences are saved per language. USD uses a fixed demo rate of €1 = $1.10. Cart item identifiers are shared across languages.

## Stripe Checkout

To enable the hosted payment screen, add a Stripe sandbox key to `.env.local` as `STRIPE_SECRET_KEY`. Use a test secret or restricted test key with read and write access to Checkout Sessions. Restart the dev server. Set `HONEYMOON_ORIGIN` to the URL where you open the shop if it differs from `http://127.0.0.1:3000`.

Place a sample order using [Stripe test card details](https://docs.stripe.com/testing). The server validates the product, variant and quantity and calculates the amount from the catalog. The return page checks the session status with Stripe before showing a confirmation. This demo has no order fulfilment. The checkout also includes a local simulation for Visa, Apple Pay and PayPal. It uses no real payment details and works without a Stripe key.

## Share a demo receipt

The confirmation URL includes the order reference. The server stores its product and total snapshot in `.honeymoon-receipts/` by default. Keep that folder on a persistent volume, or set `HONEYMOON_RECEIPTS_DIR` to a persistent directory. Use the same storage for any instances serving those links. Card details stay in the demo form and are never part of a receipt.

To open a confirmation on another device, use the same path and query string on a shop address that device can reach. The loopback address `127.0.0.1` only works on the computer running the store. A hosted store or a local server reachable on your private network can serve the same receipt to a phone.
