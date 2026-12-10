import CompanionScores from "../../components/CompanionScores";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections, collectionWorks } from "../../lib/collections";
import { getPublishedPoems } from "../../lib/poetry";
import {
  absoluteUrl,
  authorEntity,
  crownFacebook,
  breadcrumbSchema,
  buildMetadata,
} from "../../lib/seo";
import JsonLd from "../../components/JsonLd";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  collections.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = collections.find((item) => item.slug === slug);
  if (!c) notFound();
  return buildMetadata({
    title: c.name + " | Poetry by Chad T.",
    description: c.description,
    path: "/collections/" + slug,
  });
}
export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const c = collections.find((item) => item.slug === slug);
  if (!c) notFound();
  const works = collectionWorks(c, getPublishedPoems());
  const path = "/collections/" + slug;
  return (
    <main className="crown-edition">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": absoluteUrl(path),
            name: c.name,
            url: absoluteUrl(path),
            description: c.description,
            author: authorEntity(),
            hasPart: works.map((p) => ({
              "@type": "CreativeWork",
              name: p.title,
              url: absoluteUrl("/poetry/" + p.slug),
            })),
          },
          breadcrumbSchema([
            { name: "Collections", path: "/collections" },
            { name: c.name, path },
          ]),
        ]}
      />
      <div className="edition-container">
        <header className="edition-intro">
          <Link href="/collections" className="eyeline">
            Poetry collections
          </Link>
          <h1>{c.name}</h1>
          <p>{c.description}</p>
          <p className="credit">
            Poetry by <Link href="/author/chad-t">Chad T.</Link>
          </p>
          <div className="edition-actions">
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
          </div>
        </header>
        {works.length > 0 ? (
          <section>
            <h2>Read the collection</h2>
            <ol className="reading-list">
              {works.map((p) => (
                <li key={p.slug}>
                  <Link href={"/poetry/" + p.slug}>{p.title}</Link>
                  <span>{p.poemLines.find(Boolean)}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <section className="reading-note">
            <h2>About this edition</h2>
            <p>
              The collection is in preparation for the web. Individual readings
              will appear here as their published editions are confirmed.
            </p>
            <Link href="/poetry">Browse the published poems →</Link>
          </section>
        )}
        {slug === "the-things-we-choose" && <CompanionScores />}
      </div>
    </main>
  );
}
