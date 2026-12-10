import Link from "next/link";
import { socialLinks } from "../lib/seo";

export default function SupportPage() {
  return (
    <main className="crown-edition">
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">Parallax Hearts</p>
          <h1>
            Support <em>the work</em>
          </h1>
          <p>
            A listen, a shared poem, or a contribution helps this independent
            project reach its next reader.
          </p>
          <div className="edition-actions">
            <a className="ink-button" href={socialLinks.koFi}>
              Support Parallax Hearts on Ko-fi
            </a>
            <Link href="/shop">Visit the shop</Link>
          </div>
        </header>
        <div className="work-directory">
          <section>
            <h2>Share a poem</h2>
            <p>
              Every poem has a permanent page with a link you can pass along.
            </p>
            <Link href="/poetry">Find a poem</Link>
          </section>
          <section>
            <h2>Spend time in Vallen</h2>
            <p>
              Start with the record or the first illustrated page of Ballast.
            </p>
            <Link href="/music">Hear the music</Link>
            <Link href="/graphic-novel/chapter-one/page-001">
              Read page one
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
