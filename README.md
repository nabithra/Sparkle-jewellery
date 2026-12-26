# Sparkle Jewellery

A cinematic storefront for Sparkle Jewellery, using the studio wordmark and photographs from [@sparklejewelleryofficial](https://www.instagram.com/sparklejewelleryofficial/).

## Run locally

Use the pnpm version pinned in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:4173](http://localhost:4173).

For a production build:

```bash
pnpm build
pnpm start
```

## Environment

Copy `.env.example` and set:

- `NEXT_PUBLIC_SITE_URL` — canonical site origin used for metadata, sitemap, and robots. Set it to the real HTTPS origin without a trailing slash before the production build.
- `NEXT_PUBLIC_CHAT_API_URL` — optional external chatbot endpoint. The chat UI posts `{ messages: [{ role, content }] }` and expects `{ reply }`, `{ message }`, or `{ content }`. If this is empty, the assistant uses a local placeholder reply and WhatsApp fallback.

## Daily gold and silver rates

The app fetches Chennai gold and silver rates from GoodReturns, with an IBJA benchmark when available, and refreshes them automatically:

- on the first request after startup
- every 2 hours
- whenever the cached rates are from an earlier IST day

Today’s rates appear on product sample prices and on the Today’s Rates page. Rates are indicative and exclude GST and making charges.

## Deploy on Railway

Use `pnpm build` and `pnpm start` on Railway. If the service has custom build or start commands, update them to match. The start script binds to `0.0.0.0` and `$PORT`.

After deployment, check that `/sitemap.xml`, `/robots.txt`, and page canonicals use the public domain before submitting the sitemap in Search Console. Product prices shown on the site are estimates; the structured data describes the products without advertising a purchasable offer.
