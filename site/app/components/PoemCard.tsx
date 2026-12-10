import Link from "next/link";
import type { PublicPoem } from "../lib/poetry";
import Arrow from "./Arrow";

export default function PoemCard({ poem }: { poem: PublicPoem }) {
  const split = poem.poemLines.indexOf("");
  const excerpt = poem.poemLines
    .slice(0, Math.min(split < 0 ? 3 : split, 4))
    .join("\n");
  return (
    <article className="poem-card">
      <h3>
        <Link href={"/poetry/" + poem.slug}>
          {poem.title}
          <Arrow />
        </Link>
      </h3>
      <p className="poem-excerpt">{excerpt}</p>
    </article>
  );
}
