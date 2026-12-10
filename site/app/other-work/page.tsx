import Image from "next/image";
import Link from "next/link";
import Arrow from "../components/Arrow";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "Other work | Parallax Hearts",
  description:
    "Original Parallax Hearts music, the stories and art of What the Town Keeps, and essays on geometry and healing.",
  path: "/other-work",
});
const projects = [
  {
    title: "Parallax Hearts music",
    image: "/images/music-listen.jpg",
    alt: "An acoustic guitar in a pool of warm light.",
    href: "/music",
    text: "The album What the Town Keeps and original scores for Crown of Phases.",
  },
  {
    title: "What the Town Keeps",
    image: "/images/story-world.jpg",
    alt: "Rail lines lead into Vallen under a blue evening sky.",
    href: "/project",
    text: "Enter Vallen through its illustrated story, companion book, and visual archive.",
  },
];
const sections = [
  [
    "From Vallen",
    [
      ["Visual novel", "/graphic-novel"],
      ["Companion book", "/book"],
      ["Visual archive", "/visuals"],
    ],
  ],
  [
    "Essays",
    [
      ["Sacred geometry", "/sacred-geometry"],
      ["Energy & healing", "/energy-healing"],
    ],
  ],
] as const;
export default function OtherWork() {
  return (
    <main className="crown-edition">
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">Parallax Hearts</p>
          <h1>Other work</h1>
          <p>Music, stories, and the images that connect them.</p>
        </header>
        <div className="work-spread">
          {projects.map((project) => (
            <article key={project.href}>
              <Image
                src={project.image}
                alt={project.alt}
                width={768}
                height={448}
                sizes="(max-width: 760px) 90vw, 44vw"
              />
              <h2>
                <Link href={project.href}>
                  {project.title}
                  <Arrow />
                </Link>
              </h2>
              <p>{project.text}</p>
            </article>
          ))}
        </div>
        <div className="work-directory">
          {sections.map(([title, links]) => (
            <section key={title}>
              <h2>{title}</h2>
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                  <Arrow />
                </Link>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
