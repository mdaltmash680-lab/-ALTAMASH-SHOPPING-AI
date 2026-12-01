# Product data and retailer integrations

## Current MVP
The product catalogue in `lib/products.ts` is hard-coded demonstration data. Every displayed price, rating, discount and historical point is illustrative. Store links point to merchant homepages, not exact product listings. The UI and API label this source as demo.

## Before enabling live data
1. Obtain access to a retailer-approved API, affiliate feed, or licensed data provider.
2. Review the provider's terms for display, caching, refresh frequency, attribution, images, redirects and affiliate disclosures.
3. Implement a provider adapter that normalizes product identity, variant, currency, shipping, availability, timestamp and destination URL.
4. Store source and last-checked timestamp with every offer. Never merge different sizes, colours, storage variants or model numbers as if they were identical.
5. Handle unavailable, stale and failed provider responses explicitly.
6. Keep API credentials in deployment environment variables, never in source control.
7. Add monitoring, rate limits, retry/backoff and tests before public release.

## Suggested normalized live offer
```ts
type LiveOffer = {
  provider: string;
  productId: string;
  variantId?: string;
  pricePaise: number;
  currency: "INR";
  availability: "in_stock" | "out_of_stock" | "unknown";
  productUrl: string;
  checkedAt: string;
  source: "official_api" | "affiliate_feed" | "licensed_provider";
};
```

No automated scraping is included in this project.
