import Link from "next/link";
import type { PublicPoem } from "../lib/poetry";
export default function PoemCard({ poem }: { poem: PublicPoem }) {
  const split = poem.poemLines.indexOf("");
  const excerpt = poem.poemLines
    .slice(0, Math.min(split < 0 ? 3 : split, 4))
    .join("\n");
  return (
    <article className="poem-card">
      <p className="eyeline">{poem.themes.slice(0, 2).join(" · ")}</p>
      <h3>
        <Link href={"/poetry/" + poem.slug}>{poem.title}</Link>
      </h3>
      <p className="poem-excerpt">{excerpt}</p>
      <Link
        className="card-read"
        href={"/poetry/" + poem.slug}
        aria-label={"Read " + poem.title}
      >
        Read poem <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
