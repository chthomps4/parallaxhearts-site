import Link from "next/link";
import { socialLinks } from "../lib/seo";

export default function ShopPage() {
  return (
    <main className="crown-edition">
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">Parallax Hearts</p>
          <h1>
            The <em>shop</em>
          </h1>
          <p>
            Browse the current Parallax Hearts offerings on Ko-fi. Each listing
            includes its price and delivery details.
          </p>
          <div className="edition-actions">
            <a className="ink-button" href={socialLinks.koFiShop}>
              Visit the Ko-fi shop
            </a>
            <Link href="/contact">Ask about an item</Link>
          </div>
        </header>
      </div>
    </main>
  );
}
