import Image from "next/image";
import CompanionScores from "../components/CompanionScores";
import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import Arrow from "../components/Arrow";
import {
  buildMetadata,
  breadcrumbSchema,
  musicAlbumSchema,
  socialLinks,
} from "../lib/seo";
import { getStoryAsset } from "../lib/story-assets";
import { getPublicSoundtrackTracks } from "../lib/music/what-the-town-keeps";

const hero = getStoryAsset("music-listen");
export const metadata: Metadata = buildMetadata({
  title: "Music | Parallax Hearts",
  description:
    "Listen to What the Town Keeps by Parallax Hearts, a cinematic acoustic alternative album connected to the world of Vallen.",
  path: "/music",
});

export default function MusicPage() {
  const tracks = getPublicSoundtrackTracks();
  return (
    <main className="publication-page archive-page">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Music", path: "/music" },
          ]),
          musicAlbumSchema(tracks),
        ]}
      />
      <section className="editorial-container archive-hero">
        <div>
          <p className="editorial-label">Parallax Hearts · Music</p>
          <h1>
            What the
            <br />
            <em>Town Keeps</em>
          </h1>
          <p className="hero-deck">
            A cinematic acoustic alternative album from the world of Vallen.
          </p>
          <div className="editorial-actions">
            <a className="copper-button" href={socialLinks.townAlbum}>
              Play the album on SoundCloud <Arrow />
            </a>
            <a className="text-link" href={socialLinks.spotifyPlaylist}>
              Spotify playlist <Arrow />
            </a>
          </div>
          <nav className="music-contents" aria-label="Music sections">
            <a href="#track-guide">Track guide</a>
            <a href="#companion-scores">Poetry scores</a>
            <a href={socialLinks.musicFacebook}>Parallax Hearts on Facebook</a>
          </nav>
        </div>
        <Image
          src={hero.src}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          sizes="(max-width: 800px) 90vw, 38vw"
          priority
        />
      </section>
      <section
        className="editorial-container quiet-archive-section"
        id="track-guide"
        aria-labelledby="track-guide-title"
      >
        <div className="section-heading-row">
          <div>
            <h2 id="track-guide-title">Track guide</h2>
            <p>Select a track to listen or follow its story in Vallen.</p>
          </div>
        </div>
        <ol className="track-list">
          {tracks.map((track, index) => (
            <li key={track.slug}>
              <details id={track.slug}>
                <summary>
                  <span className="track-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="track-title">{track.title}</span>
                  <span className="expand-label" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="track-note">
                  <p className="editorial-label">{track.chapter}</p>
                  <p>{track.connection}</p>
                  {track.listenUrl && (
                    <a className="text-link" href={track.listenUrl}>
                      Play {track.title} on Spotify <Arrow />
                    </a>
                  )}
                  <Link className="text-link" href={track.href}>
                    Story thread <Arrow />
                  </Link>
                </div>
              </details>
            </li>
          ))}
        </ol>
        <details className="archive-details">
          <summary>About the album’s language</summary>
          <div className="archive-prose">
            <p>
              <strong>Ballast.</strong> Ballast is weight used to stabilize a
              ship, structure, or rail bed. In What the Town Keeps, it becomes
              emotional pressure: the unseen force that keeps a life, house, or
              town from tipping over. The symbolic meaning belongs to the album
              world.
            </p>
            <p>
              <strong>Signal.</strong> A signal is a sign, indication, or
              transmitted message. In the album world, signals often fail,
              repeat, or arrive too late, like emotional information moving
              through weather, distance, and silence.
            </p>
          </div>
        </details>
        <CompanionScores />
        <div className="archive-crosslinks">
          <Link className="text-link" href="/collections/the-things-we-choose">
            The Things We Choose <Arrow />
          </Link>
          <Link className="text-link" href="/project">
            The Vallen story archive <Arrow />
          </Link>
          <Link className="text-link" href="/support">
            Support the work <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
