import Image from "next/image";
import Link from "next/link";
import {
  getNovelStatusLabel,
  shouldShowReviewNovelPages,
  type NovelChapter,
  type NovelPage,
} from "../lib/novel/chapter-one";
import { getFeaturedSoundtrackTrack } from "../lib/music/what-the-town-keeps";
import { absoluteUrl } from "../lib/seo";

type NovelPageViewProps = {
  chapter: NovelChapter;
  page: NovelPage;
  previousPage?: NovelPage;
  nextPage?: NovelPage;
};

export default function NovelPageView({
  chapter,
  page,
  previousPage,
  nextPage,
}: NovelPageViewProps) {
  const isReviewOnly = page.status !== "live";
  const showReviewDetails = shouldShowReviewNovelPages();
  const visiblePages = chapter.pages.filter(
    (item) => item.status === "live" || showReviewDetails
  );
  const pageIndex = visiblePages.findIndex((item) => item.slug === page.slug);
  const pagePosition = pageIndex >= 0 ? pageIndex + 1 : 1;
  const pageTotal = Math.max(visiblePages.length, pagePosition);
  const featuredTrack = getFeaturedSoundtrackTrack();
  const listenLabel = featuredTrack?.listenUrl ? `Listen to ${featuredTrack.title}` : "Explore the music";
  const shareHref = `mailto:?subject=${encodeURIComponent(
    `Read ${page.title} from What the Town Keeps`
  )}&body=${encodeURIComponent(
    `I thought you might like this Parallax Hearts visual novel page: ${absoluteUrl(
      page.path
    )}`
  )}`;

  return (
    <main className="reader-shell">
      <section className="reader-container">
        <nav
          aria-label="Visual novel breadcrumb"
          className="reader-breadcrumb"
        >
          <Link href={chapter.path} className="reader-inline-link">
            Back to {chapter.subtitle}
          </Link>
          <div className="reader-breadcrumb-group">
            <span className="reader-page-count">
              Page {pagePosition} of {pageTotal}
            </span>
            {previousPage ? (
              <Link href={previousPage.path} className="reader-inline-link">
                Previous
              </Link>
            ) : null}
            {nextPage ? (
              <Link href={nextPage.path} className="reader-inline-link">
                Next
              </Link>
            ) : null}
          </div>
        </nav>

        <article className="reader-card">
          <div className="reader-media">
            {page.image.src ? (
              <Image
                src={page.image.src}
                alt={page.image.alt}
                width={page.image.width ?? 1536}
                height={page.image.height ?? 1024}
                priority={page.number === "001"}
                unoptimized={page.image.unoptimized}
                className="reader-image"
              />
            ) : (
              <div className="reader-image-placeholder">
                <p className="reader-kicker">
                  Artwork in review
                </p>
                <p>
                  The next cinematic still is being prepared for this page.
                </p>
              </div>
            )}
          </div>

          <div className="reader-content">
            <header className="reader-header">
              <p className="reader-kicker">
                {chapter.title}
              </p>
              <h1 className="reader-title">
                {page.title}
              </h1>
              <p className="reader-description">
                {page.description}
              </p>
              {isReviewOnly && showReviewDetails && <span className="reader-status-pill">{getNovelStatusLabel(page.status)}</span>}
            </header>

            <section
              aria-label="Page narration"
              className="reader-narration"
            >
              <div className="reader-narration-copy">
                {page.narration.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <blockquote className="reader-excerpt">
                {page.excerpt}
              </blockquote>
            </section>

            <nav
              aria-label="Visual novel page navigation"
              className="reader-nav-grid"
            >
              {previousPage ? (
                <Link
                  href={previousPage.path}
                  className="reader-nav-card"
                >
                  <span className="reader-nav-label">
                    Previous page
                  </span>
                  <span className="reader-nav-title">
                    {previousPage.title}
                  </span>
                </Link>
              ) : (
                <div className="reader-nav-spacer" />
              )}

              <Link
                href={chapter.path}
                className="reader-nav-card reader-nav-card-center"
              >
                <span className="reader-nav-label">
                  Chapter archive
                </span>
                <span className="reader-nav-title">
                  Page {pagePosition} of {pageTotal}
                </span>
              </Link>

              {nextPage ? (
                <Link
                  href={nextPage.path}
                  className="reader-nav-card reader-nav-card-next"
                >
                  <span className="reader-nav-label">
                    Next page
                  </span>
                  <span className="reader-nav-title">
                    {nextPage.title}
                  </span>
                </Link>
              ) : (
                <div className="reader-nav-spacer" />
              )}
            </nav>

            <div className="reader-endlinks">
              <a href={featuredTrack?.listenUrl ?? "/music"}>{listenLabel}</a>
              <a href={shareHref}>Share this page by email</a>
              <Link href="/support">Support the visual novel</Link>
            </div>

            {showReviewDetails ? (
              <section className="reader-review">
                <p className="reader-kicker">
                  Owner review details
                </p>
                {isReviewOnly ? (
                  <p>
                    This page is {getNovelStatusLabel(page.status)} and should remain out of
                    production navigation until approved.
                  </p>
                ) : null}
                <p>{page.image.prompt}</p>
              </section>
            ) : null}
          </div>
        </article>
      </section>
    </main>
  );
}
