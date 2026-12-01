# ALTAMASH SHOPPING AI

An original India-focused shopping discovery and price-comparison MVP.

## Included
- Responsive shopping home page with search, category filters and sorting.
- Product comparison across sample Amazon, Flipkart, Meesho, Myntra and Croma offers.
- Illustrative price history chart.
- Browser-local watchlist.
- JSON API at `/api/products`.

> **Data notice:** Catalogue, prices, ratings, discounts and price history in this MVP are illustrative demo data, not live retailer information. Merchant links currently lead to store homepages, not verified product pages. No retailer scraping or live price claims are made.

## Run locally
Requires Node.js 20.9+.
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Scripts
- `npm run dev` — development
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript

## Live data roadmap
Use retailer-authorized APIs, affiliate product feeds, or other permitted sources only. Review each provider's terms, rate limits, attribution and caching rules before integration. Never commit API keys. See `docs/PRODUCT_DATA.md`.

## Status
MVP foundation committed. Authentication, database persistence, verified live offers, alert delivery, admin panel and Android app are not implemented yet.

No third-party project source code has been copied into this repository. No open-source license is granted at this time.
