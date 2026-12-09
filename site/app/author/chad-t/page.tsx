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
          <p className="author-role">Poet and creator of Crown of Phases</p>
          <p>{bio}</p>
          <div className="edition-actions">
            <Link href="/contact">Contact Chad T.</Link>
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
            <Link href="/music">Parallax Hearts music</Link>
          </div>
        </header>
        <section>
          <h2>Published poetry</h2>
          <ul className="author-index">
            {poems.map((p) => (
              <li key={p.slug}>
                <Link href={"/poetry/" + p.slug}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
