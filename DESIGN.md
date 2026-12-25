---
name: Honeymoon
description: An unofficial Lana Del Rey-inspired merch shop and frontend portfolio project by Juan Manuel Blanco.
colors:
  warm-ivory: "#fffaf0"
  burgundy: "#72172a"
  deep-burgundy: "#49101d"
  espresso: "#351e21"
  paper-rule: "#d7c6bb"
  sand: "#f3ece1"
  lagoon-sky: "#dceaf7"
  faded-rose: "#f8e7e5"
  receipt-green: "#28523a"
  receipt-wash: "#e5eee4"
  focus-blue: "#165dab"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.055em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  square: "0px"
  pill: "50%"
spacing:
  gap: "8px"
  control: "12px"
  inset: "24px"
components:
  primary-action:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.warm-ivory}"
    rounded: "{rounded.square}"
    padding: "12px 24px"
  primary-action-hover:
    backgroundColor: "{colors.deep-burgundy}"
---

# Design System for Honeymoon

## Overview

### An unofficial collector's shop

Juan Manuel Blanco built Honeymoon as a fictional Lana Del Rey-inspired merch shop for his frontend portfolio. The pink flamingos, soft daylight and warm studio photographs carry the reference through the storefront. The shopping flow is direct in Spanish and English.

## Colors

Warm ivory is the main surface. Burgundy anchors headings, links and primary actions. Espresso keeps body copy readable. Faded rose marks selected browse and payment controls, with a burgundy edge or underline to make the state legible. Lagoon sky belongs to the home photograph. Receipt green and its wash are reserved for successful checkout. Focus blue is independent of the selected state.

## Typography

Bodoni Moda carries the wordmark, page titles and category links. DM Sans serves navigation, inputs, product details and prices. Keep prices aligned with tabular figures and let product names wrap.

## Layout

Use the shared page inset and leave more space between groups than inside one. The catalog pairs a compact filter bar with two product columns on phones and three from 900px. Keep the results count and reset action together. Checkout separates the order from payment when both columns can remain usable. A receipt reads in order from confirmation to reference, items, total and next actions.

## Elevation & Depth

Use rules and restrained surface changes for grouping. The drawer and modal sit over a backdrop. Give the checkmark a brief stamp-like entrance after checkout. The final state is immediately visible when reduced motion is enabled.

## Shapes

Keep storefront buttons, fields and product photographs square-edged. Use soft corners or circular shapes for functional marks such as payment logos and the green check.

## Components

- Primary action. Use one solid burgundy button for the next step in each area.
- Category navigation. Keep comparable links in a single row that may wrap on small screens. Preserve a clear current category in the catalog.
- Product card. Show a square photo followed by the name and price. Keep the entire card as one link.
- Filters. Pair every control with a visible label. Announce the result count without moving keyboard focus.
- Receipt. Place the green check beside the heading and keep long references readable on narrow screens.

## Do's and Don'ts

- Use original product imagery with consistent lighting and a warm neutral background.
- Check keyboard focus, both languages, narrow phone layouts and reduced motion.
- Keep payment simulation disclosures near the payment interface and confirmation.

