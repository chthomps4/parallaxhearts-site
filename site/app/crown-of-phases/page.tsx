import Link from "next/link";
import PoemCard from "../components/PoemCard";
import CollectionLinks from "../components/CollectionLinks";
import { getPublishedPoems } from "../lib/poetry";
import { getPublishedQuotes } from "../lib/quotes";
import {
  absoluteUrl,
  authorEntity,
  buildMetadata,
  crownFacebook,
} from "../lib/seo";
import JsonLd from "../components/JsonLd";
export const metadata = buildMetadata({
  title: "Crown of Phases | Original poetry by Chad T.",
  description:
    "An independent poetry project about feminine selfhood, wit, desire, grief and ordinary life. Browse published poems and their companion music.",
  path: "/crown-of-phases",
});
export default function CrownHub() {
  const poems = getPublishedPoems();
  const picks = [
    "one-ticket",
    "women-of-the-moon",
    "the-dictionary-as-witness",
  ].flatMap((s) => poems.filter((p) => p.slug === s));
  const recent = poems
    .toSorted((a, b) =>
      (b.displayDate || "").localeCompare(a.displayDate || ""),
    )
    .slice(0, 5);
  const quote = getPublishedQuotes()[0];
  return (
    <main className="crown-edition">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWorkSeries",
          name: "Crown of Phases",
          url: absoluteUrl("/crown-of-phases"),
          author: authorEntity(),
          sameAs: crownFacebook,
        }}
      />
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">
            Poetry by <Link href="/author/chad-t">Chad T.</Link>
          </p>
          <h1>
            Crown <em>of Phases</em>
          </h1>
          <p>
            A woman buys one ticket. Another takes the middle slice. A third
            lets the phone ring. These poems follow women through the decisions,
            desires, and small pleasures of being their own people.
          </p>
          <div className="edition-actions">
            <Link className="ink-button" href="/poetry">
              Read the poems →
            </Link>
            <Link href="/collections/the-things-we-choose">
              Poetry with music →
            </Link>
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
          </div>
        </header>
        <section className="edition-section">
          <div className="section-top">
            <h2>First readings</h2>
          </div>
          <div className="poem-grid">
            {picks.map((p) => (
              <PoemCard key={p.slug} poem={p} />
            ))}
          </div>
        </section>
        <section className="edition-section">
          <div className="section-top">
            <h2>Collections</h2>
            <Link href="/collections">See all →</Link>
          </div>
          <CollectionLinks featured />
        </section>
        <div className="paired-features hub-notes">
          <section>
            <h2>Recently published</h2>
            <ol className="reading-list">
              {recent.map((p) => (
                <li key={p.slug}>
                  <Link href={"/poetry/" + p.slug}>{p.title}</Link>
                </li>
              ))}
            </ol>
            <Link href="/poetry">Browse the archive by date or form →</Link>
          </section>
          <section>
            <h2>Read by theme</h2>
            <div className="theme-links">
              {[
                "Independence",
                "Wit",
                "Intimacy",
                "Friendship",
                "Grief",
                "Selfhood",
              ]
                .filter((t) => poems.some((p) => p.themes.includes(t)))
                .map((t) => (
                  <Link key={t} href={"/poetry?theme=" + encodeURIComponent(t)}>
                    {t}
                  </Link>
                ))}
            </div>
            {quote && (
              <blockquote className="fragment-pull">
                {quote.text}
                <footer>
                  <Link href={"/quotes#" + quote.slug}>
                    Quotes &amp; fragments →
                  </Link>
                </footer>
              </blockquote>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
