import Link from "next/link";
import PoetryIndex, { type ArchiveQuery } from "../components/PoetryIndex";
import ReviewNote from "../components/ReviewNote";
import { buildMetadata } from "../lib/seo";
import { getVisiblePoems, isLocalReview } from "../lib/poetry";
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  return {
    ...buildMetadata({
      title: "Poetry archive | Crown of Phases by Chad T.",
      description:
        "Search the published Crown of Phases poems by title, line, theme, collection or form.",
      path: "/poetry",
    }),
    ...((await isLocalReview()) && { robots: { index: false, follow: false } }),
  };
}
export default async function PoetryPage({
  searchParams,
}: {
  searchParams: Promise<ArchiveQuery>;
}) {
  const [poems, query] = await Promise.all([getVisiblePoems(), searchParams]);
  return (
    <main className="crown-edition">
      <ReviewNote />
      <div className="edition-container">
        <header className="edition-intro archive-heading">
          <Link href="/crown-of-phases" className="eyeline">
            Crown of Phases
          </Link>
          <h1>The poetry archive</h1>
          <p>
            Original poems by <Link href="/author/chad-t">Chad T.</Link>
          </p>
          <div className="edition-actions">
            <Link href="/collections">Browse collections</Link>
            <Link href="/quotes">Quotes &amp; fragments</Link>
            <a href="/poetry/feed.xml">Poetry RSS</a>
          </div>
        </header>
        <PoetryIndex poems={poems} query={query} />
      </div>
    </main>
  );
}
