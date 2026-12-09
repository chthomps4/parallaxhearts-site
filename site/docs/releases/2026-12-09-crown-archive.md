# Crown of Phases archive release · December 9, 2026

The existing Next.js App Router project lives in the repository's `site/` directory and deploys on its existing Vercel project. Baseline commit `30d9930` supplied 32 approved poems and 20 fragments. The canonical origin is https://www.parallaxhearts.org.

## Archive reconciliation

The Crown page's September 10–December 8 export contains 149 distinct posts. Its earliest returned record is November 5. The shorter exports cover the same set in aggregate. Of those posts, 122 contain poetry and one shares an existing poem page. Those 123 records reference 115 distinct works. Twenty-six records cover other material, including the collection introduction and a signed third-party card. Six corroborated posts on the companion Parallax Hearts page establish three additional works. Nine Facebook-evidenced works were already in the approved website archive. The resulting catalog contains 141 poems, an increase of 109. The 20 fragments have their own index.

Separate editions share a stable URL when the evidence identifies the same work. The Rings retains the approved website layout and links its variant Facebook caption. Her Own Country was transcribed from the poem card inside the November 9 Reel. The accompanying cover line and following editorial essay are distinct from the poem. Original card art accompanies One Ticket and all eight works in The Things We Choose. Its four instrumentals link to the released paired Reels.

## Route map

| Route | Purpose |
| --- | --- |
| `/`, `/crown-of-phases` | Featured reading, new poems, original music, collections, fragments and author |
| `/poetry`, `/poetry/{slug}` | Server-rendered search, collection, theme, form, title/date sort, pagination and full-text editions |
| `/collections`, `/collections/{slug}` | Editorial reading orders and released companion scores |
| `/author/chad-t`, `/about`, `/contact` | Author entity, project credits and contact |
| `/quotes` | Short fragments with their own editorial identity |
| `/music`, `/other-work` | Parallax Hearts recordings and creative projects |
| `/project`, `/book`, `/graphic-novel`, `/visuals`, `/shop`, `/support` | Existing What the Town Keeps and project routes |
| `/sacred-geometry`, `/energy-healing` | Existing explorations |
| `/sitemap.xml`, `/poetry/feed.xml` | Discovery and subscription to the published catalog |

The literary pages use parchment, ink and muted copper, Cormorant Garamond display type, and Georgia for the poem body. Verse remains selectable HTML with line breaks, stanza spacing and source italics. The music and story keep their existing visual identities.

## Weekly publishing and reconciliation

1. Export published Crown content from Meta Business Suite. Include overlapping dates and keep the originals outside the repository. Run `npm run --silent poetry:reconcile -- file1.csv file2.csv > week.csv` from `site/`. The output groups matches by exact post ID and lists every unmatched item for human review.
2. Open every unmatched post. Distinguish complete poems, collection introductions, reposts, third-party work and fragments. For multi-poem Reels, match each work to the same post. Check the full text against the approved manuscript, caption or complete original card. A cover or suggested publication time establishes neither the text nor a release.
3. Prepare private reviewed JSON containing an array in the shape of `content/poems.json`. Record the byline, primary and additional collections, optional verified scores, public source URL/ID, the export date and full-text source. The evidence hash is SHA-256 over UTF-8 lines joined with a single newline, without a trailing newline. Keep raw exports, private names, analytics and unreleased material outside Git.
4. Run `npm run poetry:import -- /path/to/reviewed.json` and inspect its result. Add `--apply` for the reviewed import. The importer rejects changed existing records, duplicate text under a new slug, and missing publication evidence. For an additional post of an existing edition, explicitly add the source reference without changing its slug or body. For a separately authorized first website publication, use the editorial workflow in [Publish a poem](../publish-a-poem.md).
5. Run `npm run poetry:validate`, `npm test`, `npm run lint`, `npm run build`, and `npm run typecheck`. Open the preview on a phone, compare HTML to the manuscript, and test the byline, permalink, artwork and credited media. Verify the live canonical, feed and sitemap after release.

## Future Crown domain

The present canonical origin is defined in `app/lib/seo.ts`. The URL inventory provides the source side of the future redirect map. After purchase and a decision about canonical ownership, test the intended target privately. Map each migrating poem's existing slug to one exact destination. Validate HTTPS, full text, metadata, media, redirects, sitemap, analytics and selected mobile pages. Introduce permanent redirects only for the approved migrated routes. Keep music, story and shop on Parallax Hearts. A partial section move uses individual URL redirects and updated internal links. Google's whole-site Change of Address is intended for a whole-site move.

## Search verification

Verify the existing Search Console property with its owner account. Submit the production sitemap, inspect the author, One Ticket and The Things We Choose, check the selected canonical, and request indexing for those representative URLs. Record dates and monitor indexing and attribution over time.
