import Link from "next/link";
import { crownFacebook, socialLinks } from "../lib/seo";

export default function SiteFooter() {
  return (
    <footer className="site-colophon">
      <div className="colophon-inner">
        <div className="colophon-brand">
          <Link href="/">Parallax Hearts</Link>
          <p>
            Independent music, poetry,
            <br /> and stories.
          </p>
        </div>
        <nav aria-label="Crown of Phases links">
          <h2>Crown of Phases</h2>
          <Link href="/crown-of-phases">First readings</Link>
          <Link href="/poetry">Poetry archive</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/quotes">Quotes &amp; fragments</Link>
          <a href={crownFacebook}>Crown of Phases on Facebook</a>
        </nav>
        <nav aria-label="Music and stories links">
          <h2>Music &amp; stories</h2>
          <Link href="/music">Parallax Hearts music</Link>
          <Link href="/project">What the Town Keeps</Link>
          <Link href="/other-work">All other work</Link>
          <a href={socialLinks.musicFacebook}>Parallax Hearts on Facebook</a>
        </nav>
        <nav aria-label="Studio links">
          <h2>Studio</h2>
          <Link href="/about">About the projects</Link>
          <Link href="/contact">Contact Chad T.</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/support">Support</Link>
        </nav>
        <div className="colophon-imprint">
          <small>© {new Date().getFullYear()} Parallax Hearts</small>
          <a href="/poetry/feed.xml">Poetry RSS</a>
        </div>
      </div>
    </footer>
  );
}
