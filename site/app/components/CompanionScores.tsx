import Link from "next/link";
import { companionScores } from "../lib/collections";
import { getPublishedPoems } from "../lib/poetry";
export default function CompanionScores() {
  const pairs = companionScores(getPublishedPoems());
  if (!pairs.length) return null;
  return (
    <section className="score-section" id="companion-scores">
      <p className="eyeline">Original music by Parallax Hearts</p>
      <h2>Four companion scores</h2>
      <p>Each Facebook Reel pairs two poems with its original instrumental.</p>
      <ol className="score-list">
        {pairs.map((pair) => (
          <li key={pair.url}>
            <h3>
              <a href={pair.url}>{pair.title} ↗</a>
            </h3>
            <p>
              {pair.poems.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 ? " · " : ""}
                  <Link href={"/poetry/" + p.slug}>{p.title}</Link>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
