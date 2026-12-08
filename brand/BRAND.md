# Wafa brand notes

## Source of truth

These assets were copied from the current app’s approved `public/brand/` directory. The supplied `wafa brand/` folder was inspected; its `wafa-cat (1).webp` is byte-identical to the current `wafa-cat.webp`, and its 640px Google Wallet logo is byte-identical to `google-wallet-program-logo.png` included here. The app’s current card and the latest repository screenshots take precedence over older prototype screens.

## Colors

| Token | Hex | Use |
| --- | --- | --- |
| Charcoal | `#131313` | Card, primary text, dark surfaces |
| Red | `#E63D3A` | Primary action and filled stamps; keep small and purposeful |
| Medium gray | `#9D9C98` | Secondary UI accents |
| Warm gray | `#DAD9D4` | Warm neutral surfaces and separators |
| Light gray | `#F2F2F2` | Canvas and light areas |
| White | `#FFFFFF` | Cards and high-contrast surfaces |
| Border | `#E2E1DE` | Hairline borders |
| Secondary text | `#55544F` | Supporting copy on light surfaces |

These values match the Wafa CSS design tokens. Avoid retired black-and-gold or green/gold palette mockups.

## Typography

- **Noto Sans Arabic Variable** is the app’s actual typeface for Arabic, Latin and Turkish UI. The app’s CSS fallback is `sans-serif`.
- The current UI uses a variable weight range: regular body copy, approximately 650 for controls, and 700–750 for headings and emphasis.
- The Wafa wordmark is supplied as outlined SVG artwork; do not substitute a font or redraw it.
- Font source: Google Fonts, [Noto Sans Arabic](https://fonts.google.com/noto/specimen/Noto+Sans+Arabic); the app pins Fontsource package `@fontsource-variable/noto-sans-arabic@5.3.0`. Arabic, Latin, Latin Extended, and Symbols WOFF2 subsets are included above.
- Font license: SIL Open Font License 1.1. The package’s license file is included as `fonts/OFL-LICENSE.txt`; redistribution is allowed under its terms.

## Asset guidance

- Use `wafa-cat-logo-dark.svg` on light backgrounds and `wafa-cat-logo-light.svg` on charcoal backgrounds. Keep the red wordmark dot and the supplied proportions.
- Use `wafa-cat-icon.svg` where the compact cat mark is needed.
- Use `wafa-cat.webp` for the mascot. It is the approved 3D black cat loaf with half-lidded eyes and soft shadow. Preserve the original aspect ratio; do not redraw it.
- `wafa-app-icon-192.png` and `wafa-app-icon-512.png` are app icon variants. `google-wallet-program-logo.png` is the approved square issuer/logo upload asset, not the customer card face.
- Keep Arabic RTL, with English brand names and counters directed correctly. Use restrained shadows, rounded corners and generous breathing room.

## Current card versus old references

The current customer card is the dark charcoal card with Wafa’s cat wordmark, mascot, scissors/gift stamps, a dynamic visits-remaining message and a light QR inset. The wallet actions and refresh action sit below the card. Older dashboard prototype screens are useful for hierarchy but may show older layout, names, counts or scannable QR codes; those details were not carried into this kit. The exported QR-looking panel is a clearly marked decorative demo placeholder and cannot be used to scan a customer.
