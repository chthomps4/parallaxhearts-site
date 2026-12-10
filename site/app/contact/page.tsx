import Image from "next/image";
import Link from "next/link";
import {
  buildMetadata,
  contactEmail,
  crownFacebook,
  socialLinks,
} from "../lib/seo";

export const metadata = buildMetadata({
  title: "Contact & follow | Parallax Hearts",
  description:
    "Write to Chad T., follow Crown of Phases poetry on Facebook, and find the music channels for Parallax Hearts.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="crown-edition">
      <div className="edition-container contact-spread">
        <div>
          <header className="edition-intro">
            <p className="eyeline">Parallax Hearts</p>
            <h1>
              Contact <em>&amp; follow</em>
            </h1>
            <p>
              For a note about a poem, a recording, or the stories of Vallen,
              write to <Link href="/author/chad-t">Chad T.</Link>
            </p>
            <a className="contact-mail" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </header>
          <section className="contact-project">
            <h2>Crown of Phases</h2>
            <p>Poems and their original Facebook editions.</p>
            <a href={crownFacebook}>Crown of Phases on Facebook</a>
          </section>
          <section className="contact-project">
            <h2>Parallax Hearts</h2>
            <p>Recordings, videos, and updates from the music project.</p>
            <div className="contact-platforms">
              <a href={socialLinks.musicFacebook}>
                Parallax Hearts on Facebook
              </a>
              <a href={socialLinks.instagram}>Instagram</a>
              <a href={socialLinks.youtube}>YouTube</a>
              <a href={socialLinks.soundCloud}>SoundCloud</a>
              <a href={socialLinks.spotifyArtist}>Spotify</a>
            </div>
          </section>
        </div>
        <figure className="contact-plate">
          <Image
            src="/images/contact-porch.jpg"
            alt="A lit porch on a rainy night in Vallen."
            width={1200}
            height={1400}
            sizes="(max-width: 760px) 90vw, 35vw"
          />
          <figcaption>
            <Link href="/project">What the Town Keeps</Link> · Vallen
          </figcaption>
        </figure>
      </div>
    </main>
  );
}
