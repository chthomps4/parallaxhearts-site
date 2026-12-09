import Link from "next/link";
import Image from "next/image";
import { buildMetadata } from "./lib/seo";
import { getPublishedPoems } from "./lib/poetry";
import PoemCard from "./components/PoemCard";
import CollectionLinks from "./components/CollectionLinks";

export const metadata = buildMetadata({
  title: "Crown of Phases · Poetry by Chad T. | Parallax Hearts",
  description:
    "Read Crown of Phases, original poetry by Chad T. Explore Women of the Moon, The Things We Choose and original music by Parallax Hearts.",
  path: "/",
});
export default function Home() {
  const poems = getPublishedPoems();
  const lead = poems.find((p) => p.slug === "one-ticket") || poems[0];
  const recent = poems
    .filter((p) => p !== lead)
    .sort(
      (a, b) =>
        (b.displayDate || "").localeCompare(a.displayDate || "") ||
        a.title.localeCompare(b.title),
    )
    .slice(0, 3);
  return (
    <main className="crown-edition home-edition">
      <div className="edition-container">
        <section className="cover-grid">
          <div className="cover-copy">
            <p className="eyeline">
              Original poetry by <Link href="/author/chad-t">Chad T.</Link>
            </p>
            <h1>
              Crown
              <br />
              <em>of Phases</em>
            </h1>
            {lead && (
              <div className="cover-excerpt">
                <blockquote>
                  {lead.poemLines
                    .slice(
                      0,
                      lead.poemLines.includes("")
                        ? lead.poemLines.indexOf("")
                        : 4,
                    )
                    .join("\n")}
                </blockquote>
                <p>
                  From <cite>{lead.title}</cite>
                </p>
              </div>
            )}
            <div className="edition-actions">
              {lead && (
                <Link className="ink-button" href={"/poetry/" + lead.slug}>
                  Read {lead.title} <span aria-hidden="true">↗</span>
                </Link>
              )}
              <Link href="/poetry">Explore all poetry →</Link>
            </div>
          </div>
          <figure className="cover-plate">
            <Image
              src="/images/crown-of-phases/lunar-plate.webp"
              alt="A copper moon suspended in fine orbital lines above dark water."
              width={1000}
              height={1000}
              sizes="(max-width: 720px) 91vw, 44vw"
              preload
            />
            <figcaption>
              Crown of Phases <i>·</i> Lunar study
            </figcaption>
          </figure>
        </section>
        <section className="edition-section">
          <div className="section-top">
            <h2>The collections</h2>
            <Link href="/collections">All collections →</Link>
          </div>
          <CollectionLinks archive />
        </section>
        <section className="edition-section">
          <div className="section-top">
            <h2>Recently published</h2>
            <Link href="/poetry">Poetry archive →</Link>
          </div>
          <div className="poem-grid">
            {recent.map((p) => (
              <PoemCard key={p.slug} poem={p} />
            ))}
          </div>
        </section>
      </div>
      <section className="ink-band">
        <div className="edition-container paired-features">
          <div>
            <p className="eyeline">Poetry &amp; sound</p>
            <h2>The Things We Choose</h2>
            <p>
              Eight poems by Chad T., paired with four original scores by
              Parallax Hearts.
            </p>
            <Link href="/collections/the-things-we-choose">
              Read and listen →
            </Link>
          </div>
          <div>
            <p className="eyeline">What the Town Keeps</p>
            <h2>The music of Vallen</h2>
            <p>
              The original album, the companion book, and a visual novel set in
              a rain-dark town.
            </p>
            <Link href="/music">Listen to the album →</Link>
            <Link href="/project">Enter the story →</Link>
          </div>
        </div>
      </section>
      <section className="edition-container author-band">
        <h2>Meet Chad T.</h2>
        <p>
          The poet behind Crown of Phases writes about feminine autonomy, wit,
          and the ordinary moments that stay with us.
        </p>
        <div className="edition-actions">
          <Link href="/author/chad-t">About the author →</Link>
          <Link href="/contact">Send a note →</Link>
        </div>
      </section>
    </main>
  );
}
