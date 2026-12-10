import Link from "next/link";
import Image from "next/image";
import { buildMetadata, crownFacebook } from "./lib/seo";
import { getPublishedPoems } from "./lib/poetry";
import Arrow from "./components/Arrow";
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
                  Read {lead.title} <Arrow />
                </Link>
              )}
              <Link href="/poetry">Explore all poetry</Link>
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
            <h2>Start reading</h2>
            <Link href="/collections">All collections →</Link>
          </div>
          <CollectionLinks featured includeArchive />
        </section>
        <section className="edition-section">
          <div className="section-top">
            <h2>Recently published</h2>
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
          </div>
          <div className="poem-grid">
            {recent.map((p) => (
              <PoemCard key={p.slug} poem={p} />
            ))}
          </div>
        </section>
        <div className="studio-notes">
          <section>
            <p className="eyeline">Meet the author</p>
            <h2>
              <Link href="/author/chad-t">Chad T.</Link>
            </h2>
            <p>
              The creator of Crown of Phases writes about feminine autonomy,
              wit, and the ordinary moments that stay with us.
            </p>
            <Link href="/contact">Write to Chad T.</Link>
          </section>
          <section>
            <p className="eyeline">Poetry &amp; music</p>
            <h2>Poems with a score</h2>
            <p>
              In <em>The Things We Choose</em>, eight poems by Chad T. are
              paired with four original instrumentals by Parallax Hearts.
            </p>
            <Link href="/collections/the-things-we-choose#companion-scores">
              Hear the four scores
            </Link>
          </section>
        </div>
      </div>
      <section className="ink-band">
        <div className="edition-container town-spread">
          <Image
            src="/images/story-world.jpg"
            alt="Dusk over the rooftops and rail lines of Vallen."
            width={768}
            height={512}
            sizes="(max-width: 760px) 90vw, 44vw"
          />
          <div>
            <p className="eyeline">Music &amp; stories</p>
            <h2>What the Town Keeps</h2>
            <p>
              An album by Parallax Hearts opens onto Vallen, a town of old
              houses, rail lines, and rain.
            </p>
            <div className="edition-actions">
              <Link href="/music">
                Hear the album <Arrow />
              </Link>
              <Link href="/project">Enter Vallen</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
