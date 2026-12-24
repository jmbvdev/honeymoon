# Honeymoon storefront

Honeymoon is a bilingual clothing, accessories and vinyl shop built as a frontend portfolio project. It follows a shopper from discovery and sizing to a mock checkout and an order history. [Open the storefront on Netlify](https://deploy-preview-1--honeymoon-shop.netlify.app/).

## Three decisions

| Problem | Decision | How I checked it |
| --- | --- | --- |
| A shopper wants to return to a filtered view. | Category, search, price sort, gender and size are reflected in the URL. Filters apply as they change. | Playwright combines filters, reloads the URL and checks the resulting product counts. |
| A shopper should be able to reach the cart while browsing. | The mobile header stays at the top. On desktop, the same cart control becomes fixed when the header leaves the viewport. | Browser tests scroll past the header, open the drawer and check that the URL stays on the catalog. |
| Checkout needs realistic recovery with minimal setup. | Visa, Apple Pay and PayPal use a local simulation. A shopper can request one decline, change methods or retry, and reopen the saved receipt in the same browser. | The decline test confirms the error receives focus, the cart survives, and a second attempt creates a receipt. |

The purchase simulation stores only the receipt and cart selections in the browser. Card fields are temporary and stay on the page. Local receipts are specific to the browser and the site's origin.

## Accessibility and loading

The first automated axe run found a label-in-name mismatch on desktop in both the catalog and checkout. The header displayed `EN · USD`, while the accessible name only said “Language and currency.” The accessible name now starts with the visible label. Desktop and mobile tests scan the catalog, populated checkout and payment review against axe's WCAG 2 A/AA and 2.1 A/AA rules. These scans are a regression check alongside the keyboard tests.

A production Chrome trace of `/shop` showed that the large grid prefetched product routes before a shopper chose one. Grid cards in the catalog now wait for activation, and the first product image loads eagerly at high priority. Other product images retain lazy loading.

| Local catalog metric | Before | After |
| --- | ---: | ---: |
| Desktop Next.js route requests before any interaction | 19 | 9 |
| Mobile Next.js route requests before any interaction | 13 | 5 |
| Desktop median observed LCP | 268 ms | 132 ms |
| Mobile median observed LCP | 144 ms | 88 ms |

The measurements use three fresh browser contexts per viewport, the same machine and local production builds, with a 1.4-second observation after the first image decoded. Asset caches on the server were allowed to warm across runs, so the route counts are more useful than the timings for regression tracking. These timings describe the local experiment. Netlify, device speed and network conditions can change what shoppers see.

The populated checkout was also profiled in one fresh desktop context and one fresh mobile context. Both requested one product image and transferred about 168 KiB of JavaScript. This records what the local checkout transfers in that test environment.

## Review

The [pull request workflow](../.github/workflows/checks.yml) installs locked dependencies, builds the production site, runs lint and type checking, and exercises the desktop and mobile Playwright projects. It attaches failure artifacts for diagnosis. The [in-app walkthrough](../app/demo/page.tsx) covers the same shopping and recovery flow.
