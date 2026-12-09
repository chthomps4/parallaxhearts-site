import Link from "next/link";
export default function About() {
  return (
    <main className="crown-edition">
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">About Parallax Hearts</p>
          <h1>
            Poetry, music,
            <br />
            <em>and the town.</em>
          </h1>
          <p>
            Parallax Hearts is the home of an original music project and a
            growing body of writing by{" "}
            <Link href="/author/chad-t">Chad T.</Link>
          </p>
        </header>
        <div className="about-body">
          <section>
            <h2>Crown of Phases</h2>
            <p>
              Chad T. is the poet and creator of Crown of Phases. The work
              follows feminine autonomy, desire, friendship, and grief through
              ordinary life. Each published poem has its own reading page.
            </p>
            <Link href="/poetry">Read the poetry archive →</Link>
          </section>
          <section>
            <h2>Parallax Hearts</h2>
            <p>
              Original music has its own place here. In{" "}
              <em>The Things We Choose</em>, four Parallax Hearts instrumentals
              accompany eight poems. The recordings can be heard alongside the
              published readings.
            </p>
            <Link href="/collections/the-things-we-choose">
              Explore the collection →
            </Link>
          </section>
          <section>
            <h2>What the Town Keeps</h2>
            <p>
              The album opens onto Vallen, a fictional town of old houses, rail
              lines, and rain. Visit the track guide, follow the visual novel,
              or browse the companion book.
            </p>
            <div className="edition-actions">
              <Link href="/music">Listen →</Link>
              <Link href="/project">Enter Vallen →</Link>
              <Link href="/book">The book →</Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
