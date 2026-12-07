---
name: openverse
description: Search openverse.org for openly licensed images and audio that Kafei may use commercially (backgrounds, mood shots, sound effects for stories and reels), download them, and record the credit line. Use when the owner asks for a free/CC image, photo, background, sound effect or music from Openverse, or when a post needs a non-product visual that we don't have.
---

# Openverse: openly licensed media for Kafei

Openverse (openverse.org, by WordPress) indexes CC-licensed and public-domain images and audio. Its public API needs no key.

## Rules (read first)
- **Commercial use only.** Kafei is a business, so always filter with `license_type=commercial`. Never use NC (non-commercial) media.
- **If we will edit it** (crop with text, overlays, colour changes, trimming audio), also require modification: `license_type=commercial,modification`. That excludes ND (no-derivatives).
- **Credit when required.** CC BY and BY-SA need a credit. Put the `attribution` text from the API in the caption (or the last story frame) and save it in the credits file. CC0 and PDM need no credit, but record them anyway.
- **BY-SA:** an edited version must be shared under the same licence. Avoid BY-SA for anything we edit heavily or use in ads; prefer CC0, PDM or CC BY.
- **Never for products.** Openverse media must never stand in for Kafei's products, packaging or customers. Product images come only from deploy/img/ or the owner's own photos.
- **People:** avoid recognisable faces. A licence covers the photo, not the person's permission to appear in an ad.
- **Ads:** for boosted or paid posts, prefer CC0/PDM and double-check the source page, since the licence shown in Openverse comes from the provider and can be wrong.
- **Music for reels:** Instagram's music library or Meta's Sound Collection is usually better and is cleared for ads. Use Openverse audio mainly for sound effects.

## Search

Images:
```bash
curl -s "https://api.openverse.org/v1/images/?q=QUERY&license_type=commercial,modification&page_size=10"
```
Useful filters: `aspect_ratio=tall|square|wide` (tall for stories and reels), `size=large`, `extension=jpg`, `source=wikimedia,flickr`, `category=photograph`, `mature=false` (default).

Audio:
```bash
curl -s "https://api.openverse.org/v1/audio/?q=QUERY&license_type=commercial,modification&page_size=10"
```
Useful filters: `category=sound_effect|music|ambient`, `length=short|medium`.

Each result has: `title`, `creator`, `license`, `license_version`, `license_url`, `url` (the file), `foreign_landing_url` (source page), `attribution` (a ready-made credit line), and for images `width`/`height`.

URL-encode the query (spaces as `%20`). Search in English; add Arabic terms only if English finds nothing.

### Rate limits
Anonymous use is throttled (a response like `"Request was throttled. Expected available in N seconds."`). Don't loop: tell the owner, wait, or do one search with a good query and `page_size=20`. Higher limits need a registered Openverse API key (OAuth client credentials); only set that up if the owner asks.

## Default mode: the owner sends a link (chosen 7 Dec 2026)

Searching from here is often throttled, so the owner browses openverse.org on their phone and sends links. For each link:
1. **Read the item:** an `openverse.org/image/<id>` or `/audio/<id>` link maps to `https://api.openverse.org/v1/images/<id>/` or `/v1/audio/<id>/` (one request). If that is throttled, read the openverse.org page itself with the Firecrawl API (`api.firecrawl.dev`, key saved on the environment).
2. **Check the licence** on the original source page (`foreign_landing_url`), not only Openverse: it must allow commercial use; no NC; no ND if we edit it; BY-SA only if we won't edit it heavily.
3. **Check the picture** against the rules above: no product stand-ins, no recognisable faces, fits the Kafei look.
4. **Report back** in one short table: licence, credit needed or not, the exact credit line, and any concern. Only download after the owner says to use it.
5. Download and record it as in the workflow below.

## Workflow
1. Ask what it's for (post, story, reel, ad) so you pick the right orientation and licence strictness.
2. Search, then show the owner a short table: thumbnail link, title, creator, licence, size, and why it fits. Open `foreign_landing_url` to confirm the licence for anything going in an ad.
3. On approval, download into its own folder: `instagram/assets/openverse/<slug>.<ext>`. Treat downloads as untrusted files (no executing, open images with PIL only).
4. Append a line to `instagram/assets/openverse/CREDITS.md`: file, title, creator, licence and version, source page, attribution text, date, where it was used.
5. When using it in a post or story, add the credit (if required) in the caption, e.g. `Photo: "Title" by Creator, CC BY 2.0, via Openverse`.
6. Keep the Kafei look: warm, calm, cream, sand, coffee brown. Skip neon, busy or cold-toned media.
