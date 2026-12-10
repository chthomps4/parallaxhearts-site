import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import { getPublishedPoems } from "../../lib/poetry";
import {
  absoluteUrl,
  authorEntity,
  buildMetadata,
  crownFacebook,
} from "../../lib/seo";
const bio =
  "Chad T. is an independent poet and the creator of Crown of Phases. His poems explore feminine autonomy, wit, desire, and the subtle importance of ordinary life. His writing also connects with original music released under Parallax Hearts.";
export const metadata = buildMetadata({
  title: "Chad T. — poet and creator of Crown of Phases",
  description: bio,
  path: "/author/chad-t",
});
export default function AuthorPage() {
  const poems = getPublishedPoems().sort((a, b) =>
    a.title.localeCompare(b.title, "en"),
  );
  const letters = Object.groupBy(poems, (poem) =>
    poem.title[0].toLocaleUpperCase("en"),
  );
  return (
    <main className="crown-edition">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": absoluteUrl("/author/chad-t") + "#profile",
          url: absoluteUrl("/author/chad-t"),
          name: "Chad T. — poet and creator of Crown of Phases",
          mainEntity: { ...authorEntity(), description: bio },
        }}
      />
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">The author</p>
          <h1>Chad T.</h1>
          <p>{bio}</p>
          <div className="edition-actions">
            <Link href="/contact">Contact Chad T.</Link>
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
            <Link href="/music">Parallax Hearts music</Link>
          </div>
        </header>
        <section>
          <div className="section-top">
            <h2>Published poetry</h2>
            <Link href="/poetry">Search all {poems.length} poems</Link>
          </div>
          <div className="author-letters">
            {Object.entries(letters).map(([letter, works = []]) => (
              <details key={letter}>
                <summary>
                  <span>{letter}</span>
                  <small>
                    {works.length} {works.length === 1 ? "poem" : "poems"}
                  </small>
                </summary>
                <ul>
                  {works.map((poem) => (
                    <li key={poem.slug}>
                      <Link href={"/poetry/" + poem.slug}>{poem.title}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
