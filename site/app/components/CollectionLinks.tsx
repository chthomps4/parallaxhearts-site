import Link from "next/link";
import { collections } from "../lib/collections";
import Arrow from "./Arrow";

export default function CollectionLinks({
  archive = false,
}: {
  archive?: boolean;
}) {
  const items = archive
    ? [
        ...collections
          .slice(0, 2)
          .map((c) => ({
            name: c.name,
            description: c.description,
            href: "/collections/" + c.slug,
          })),
        {
          name: "Complete poetry archive",
          description:
            "Find a poem by its title, a line you remember, or a subject you keep coming back to.",
          href: "/poetry",
        },
      ]
    : collections.map((c) => ({
        name: c.name,
        description: c.description,
        href: "/collections/" + c.slug,
      }));
  return (
    <div className="collection-links">
      {items.map((c) => (
        <article key={c.href}>
          <h3>
            <Link href={c.href}>
              {c.name}
              <span aria-hidden="true">
                <Arrow />
              </span>
            </Link>
          </h3>
          <p>{c.description}</p>
        </article>
      ))}
    </div>
  );
}
