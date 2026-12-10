import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getVisiblePoem,
  getVisiblePoems,
  isLocalReview,
} from "../../lib/poetry";
import {
  absoluteUrl,
  authorEntity,
  crownFacebook,
  publisherEntity,
  breadcrumbSchema,
  buildMetadata,
} from "../../lib/seo";
import { collectionHref } from "../../lib/collections";
import JsonLd from "../../components/JsonLd";
import ReviewNote from "../../components/ReviewNote";
import SharePoem from "../../components/SharePoem";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getVisiblePoem((await params).slug);
  if (!p) notFound();
  return {
    ...buildMetadata({
      title: p.title + " — Chad T. | Crown of Phases",
      description: p.summary,
      path: "/poetry/" + p.slug,
      image: p.shareImage || "/poetry/" + p.slug + "/opengraph-image",
      type: "article",
    }),
    ...((await isLocalReview()) && { robots: { index: false, follow: false } }),
  };
}
export default async function PoemPage({ params }: Props) {
  const p = await getVisiblePoem((await params).slug);
  if (!p) notFound();
  const review = await isLocalReview();
  const all = (await getVisiblePoems()).toSorted((a, b) =>
    a.title.localeCompare(b.title, "en"),
  );
  const i = all.findIndex((x) => x.slug === p.slug);
  const related = all
    .filter(
      (x) =>
        x.slug !== p.slug &&
        (x.collections.some(
          (c) => c !== "Crown of Phases" && p.collections.includes(c),
        ) ||
          x.themes.some((t) => p.themes.includes(t))),
    )
    .slice(0, 3);
  const url = absoluteUrl("/poetry/" + p.slug);
  const groups: { line: string; index: number }[][] = [[]];
  p.poemLines.forEach((line, index) => {
    if (line === "") groups.push([]);
    else groups[groups.length - 1].push({ line, index });
  });
  const firstFb = p.facebook[0];
  const dateLabel =
    firstFb && firstFb.date === p.displayDate
      ? "Facebook edition"
      : "Website edition";
  return (
    <main className="crown-edition reader-edition">
      <ReviewNote />
      {!review && (
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              "@id": url,
              name: p.title,
              url,
              identifier: p.slug,
              author: authorEntity(),
              creator: authorEntity(),
              publisher: publisherEntity(),
              inLanguage: "en",
              genre: p.form,
              text: p.poemLines.join("\n"),
              description: p.summary,
              copyrightHolder: authorEntity(),
              ...(p.displayDate && { datePublished: p.displayDate }),
              image: absoluteUrl(
                p.shareImage || "/poetry/" + p.slug + "/opengraph-image",
              ),
              isPartOf: p.collections.map((c) => ({
                "@type": "CreativeWorkSeries",
                name: c,
                url: absoluteUrl(collectionHref(c)),
              })),
            },
            breadcrumbSchema([
              { name: "Poetry", path: "/poetry" },
              { name: p.title, path: "/poetry/" + p.slug },
            ]),
          ]}
        />
      )}
      <nav
        className="edition-container reading-breadcrumb"
        aria-label="Poem navigation"
      >
        <Link href="/poetry">Poetry archive</Link>
        <span aria-hidden="true">/</span>
        <Link href={collectionHref(p.collection)}>{p.collection}</Link>
      </nav>
      <article className="reading-sheet">
        <header>
          <p className="eyeline">{p.form} · Crown of Phases</p>
          <h1>{p.title}</h1>
          <p className="poem-byline">
            By <Link href="/author/chad-t">{p.author}</Link>
          </p>
        </header>
        <div className="poem-text">
          {groups.map((group, j) => (
            <p className="poem-stanza" key={j}>
              {group.map(({ line, index }, n) => (
                <Fragment key={index}>
                  {n > 0 && "\n"}
                  {p.italicLines.includes(index) ? <em>{line}</em> : line}
                </Fragment>
              ))}
            </p>
          ))}
        </div>
        <footer className="reader-colophon">
          <p>© Chad T. · All rights reserved.</p>
          {p.displayDate && (
            <p>
              {dateLabel} ·{" "}
              <time dateTime={p.displayDate}>
                {new Intl.DateTimeFormat("en-US", {
                  dateStyle: "long",
                  timeZone: "UTC",
                }).format(new Date(p.displayDate + "T12:00:00Z"))}
              </time>
            </p>
          )}
          <div className="edition-actions">
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
            {p.collections.map((c) => (
              <Link key={c} href={collectionHref(c)}>
                {c}
              </Link>
            ))}
          </div>
        </footer>
      </article>
      <div className="reader-notes">
        <SharePoem title={p.title} url={url} localReview={review} />
        {p.editionNote && <p>{p.editionNote}</p>}
        {p.facebook.some((f) => f.url) && (
          <details>
            <summary>
              Original Facebook {p.facebook.length > 1 ? "posts" : "post"}
            </summary>
            <ul>
              {p.facebook.map(
                (f) =>
                  f.url && (
                    <li key={f.url}>
                      <a href={f.url}>
                        {f.channel} · {f.date} ↗
                      </a>
                    </li>
                  ),
              )}
            </ul>
          </details>
        )}
        {p.music.length > 0 && (
          <section>
            <h2>Companion music</h2>
            {p.music.map((t) => (
              <p key={t.url}>
                <a href={t.url}>{t.title} ↗</a> · Original music by {t.credit}
              </p>
            ))}
          </section>
        )}
        {p.heroImage && (
          <details>
            <summary>View the original artwork</summary>
            <Image
              src={p.heroImage}
              width={p.imageWidth || 864}
              height={p.imageHeight || 1080}
              alt={p.imageAlt}
              sizes="(max-width: 700px) 88vw, 540px"
            />
          </details>
        )}
        <nav className="page-turn" aria-label="Poems in alphabetical order">
          {all[i - 1] && (
            <Link href={"/poetry/" + all[i - 1].slug}>
              ← Previous poem · {all[i - 1].title}
            </Link>
          )}
          {all[i + 1] && (
            <Link href={"/poetry/" + all[i + 1].slug}>
              Next poem · {all[i + 1].title} →
            </Link>
          )}
        </nav>
        {related.length > 0 && (
          <section>
            <h2>Related poems</h2>
            <ul>
              {related.map((x) => (
                <li key={x.slug}>
                  <Link href={"/poetry/" + x.slug}>{x.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
