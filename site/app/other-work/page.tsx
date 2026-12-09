import Link from "next/link";
import { buildMetadata } from "../lib/seo";
export const metadata = buildMetadata({
  title: "Other work | Parallax Hearts",
  description:
    "Listen to original Parallax Hearts music and explore the stories, book and visual art of What the Town Keeps.",
  path: "/other-work",
});
const work = [
  [
    "Listen to the music",
    "Original Parallax Hearts recordings and the What the Town Keeps track guide.",
    "/music",
  ],
  [
    "What the Town Keeps",
    "Enter the fictional town of Vallen and follow its stories.",
    "/project",
  ],
  [
    "The visual novel",
    "Read Chapter One, Ballast, page by page.",
    "/graphic-novel",
  ],
  ["The book", "Visit the companion book archive.", "/book"],
  ["Visual work", "Browse the artwork behind the story.", "/visuals"],
  ["The shop", "Visit the project shop.", "/shop"],
  [
    "Sacred geometry",
    "Explore the geometric forms that recur in the work.",
    "/sacred-geometry",
  ],
  [
    "Energy & healing",
    "Read the notes on practices and evidence.",
    "/energy-healing",
  ],
];
export default function OtherWork() {
  return (
    <main className="crown-edition">
      <div className="edition-container">
        <header className="edition-intro">
          <p className="eyeline">Parallax Hearts</p>
          <h1>Other work</h1>
          <p>Original music, visual art, and stories from Vallen.</p>
        </header>
        <div className="collection-links">
          {work.map(([name, description, href]) => (
            <article key={href}>
              <h2>
                <Link href={href}>{name} →</Link>
              </h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
