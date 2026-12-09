import Link from "next/link";
import CollectionLinks from "../components/CollectionLinks";
import JsonLd from "../components/JsonLd";
import { absoluteUrl, authorEntity, buildMetadata } from "../lib/seo";
export const metadata = buildMetadata({
  title: "Poetry collections by Chad T. | Crown of Phases",
  description:
    "Read the Crown of Phases collections, from Women of the Moon to The Things We Choose.",
  path: "/collections",
});
export default function CollectionsPage() {
  return (
    <main className="crown-edition">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Crown of Phases poetry collections",
          url: absoluteUrl("/collections"),
          author: authorEntity(),
        }}
      />
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">Crown of Phases</p>
          <h1>The collections</h1>
          <p>
            Poems by <Link href="/author/chad-t">Chad T.</Link>, gathered into
            reading sequences.
          </p>
        </header>
        <CollectionLinks />
      </div>
    </main>
  );
}
