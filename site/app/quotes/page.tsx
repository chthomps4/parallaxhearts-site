import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVisibleQuotes } from "../lib/quotes";
import { isLocalReview } from "../lib/poetry";
import { buildMetadata, absoluteUrl, crownFacebook } from "../lib/seo";
import QuotesIndex from "../components/QuotesIndex";
import Link from "next/link";
import ReviewNote from "../components/ReviewNote";
import JsonLd from "../components/JsonLd";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const quotes = await getVisibleQuotes();
  if (!quotes.length)
    return {
      title: "Page not found | Parallax Hearts",
      robots: { index: false, follow: false },
    };
  return {
    ...buildMetadata({
      title: "Quotes & Fragments | Crown of Phases",
      description:
        "Original fragments from Crown of Phases: brief thoughts on ordinary life, wonder, and the patterns we notice.",
      path: "/quotes",
    }),
    ...((await isLocalReview()) && { robots: { index: false, follow: false } }),
  };
}
export default async function QuotesPage() {
  const quotes = await getVisibleQuotes();
  if (!quotes.length) notFound();
  const review = await isLocalReview();
  return (
    <main className="crown-edition">
      <ReviewNote />
      {!review && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Quotes & Fragments",
            url: absoluteUrl("/quotes"),
            hasPart: quotes.map((quote) => ({
              "@type": "CreativeWork",
              name: quote.title,
              text: quote.text,
              url: absoluteUrl(`/quotes#${quote.slug}`),
              creator: {
                "@type": "Person",
                name: "Chad T.",
                url: absoluteUrl("/author/chad-t"),
              },
            })),
          }}
        />
      )}
      <div className="edition-container">
        <header className="edition-intro">
          <Link href="/crown-of-phases" className="eyeline">
            Crown of Phases
          </Link>
          <h1>
            Quotes <em>&amp; fragments</em>
          </h1>
          <p>
            Short pieces by <Link href="/author/chad-t">Chad T.</Link>
          </p>
          <div className="edition-actions">
            <Link href="/poetry">Poetry archive</Link>
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
          </div>
        </header>
        <QuotesIndex quotes={quotes} localReview={review} />
      </div>
    </main>
  );
}
