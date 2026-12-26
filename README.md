# Sparkle Jewellery

A cinematic storefront for Sparkle Jewellery, using the studio wordmark and photographs from [@sparklejewelleryofficial](https://www.instagram.com/sparklejewelleryofficial/).

## Run locally

```bash
npm start
```

Open [http://localhost:4173](http://localhost:4173).

## Daily gold and silver rates

The server fetches Chennai gold and silver rates and refreshes them automatically:

- on startup
- every 2 hours
- whenever the cached rates are from an earlier day

Today’s rates appear in the announcement bar and on the Today’s Rates page. Rates are indicative and exclude GST and making charges.
