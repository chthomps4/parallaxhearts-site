import Image from "next/image";
import Link from "next/link";
import Arrow from "./components/Arrow";
import JsonLd from "./components/JsonLd";
import VallenGallery from "./components/VallenGallery";
import {
  buildMetadata,
  crownSite,
  defaultKeywords,
  musicGroupSchema,
  socialLinks,
} from "./lib/seo";
import styles from "./home.module.css";

export const metadata = buildMetadata({
  title: "Parallax Hearts | Original Music, Poetry & Illustrated Stories",
  description:
    "Listen to What the Town Keeps by Parallax Hearts, follow Elias Vale into the town of Vallen, and read Chad T.’s poetry at Crown of Phases.",
  keywords: defaultKeywords,
});

const works = [
  {
    medium: "Music",
    title: "What the Town Keeps",
    description:
      "The first song is called “Ballast.” So is the first chapter of the story that grew around the album.",
    image: "/images/music-listen.jpg",
    action: "Listen on SoundCloud",
    href: socialLinks.townAlbum,
  },
  {
    medium: "Visual novel",
    title: "Ballast",
    description:
      "Elias Vale comes to Vallen to inspect a house. Before he can test a single door, he has to cross the rails.",
    image: "/images/story-world.jpg",
    action: "Read chapter one",
    href: "/graphic-novel/chapter-one/page-001",
  },
  {
    medium: "Poetry",
    title: "Crown of Phases",
    description:
      "Chad T.’s poems trace the divine feminine through the phases of the moon and the everyday lives of women.",
    image: "/images/crown-of-phases/lunar-plate.webp",
    action: "Visit crownofphases.space",
    href: crownSite,
  },
];

export default function Home() {
  return (
    <main className={styles.home}>
      <JsonLd data={musicGroupSchema()} />
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.intro}>
          <h1 id="home-title">
            Parallax <em>Hearts</em>
          </h1>
          <p>Original music, poetry, and illustrated stories by Chad T.</p>
          <div className={styles.actions}>
            <Link className={styles.listen} href="/music">
              <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true">
                <path fill="currentColor" d="M1 0 16 9 1 18Z" />
              </svg>
              Listen to the music
            </Link>
            <Link href="/project">
              Enter Vallen <Arrow />
            </Link>
          </div>
        </div>
        <VallenGallery />
      </section>
      <section className={styles.work} aria-labelledby="work-title">
        <h2 id="work-title">
          Explore the work
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M12 0C13 10 14 11 24 12C14 13 13 14 12 24C11 14 10 13 0 12C10 11 11 10 12 0Z" />
          </svg>
        </h2>
        <div className={styles.features}>
          {works.map((work) => (
            <article key={work.href}>
              <div className={styles.art}>
                <Image
                  src={work.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 90vw, (max-width: 1312px) 29vw, 376px"
                />
              </div>
              <span>{work.medium}</span>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
              <Link href={work.href}>
                {work.action} <Arrow />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
