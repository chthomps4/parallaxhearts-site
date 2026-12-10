import Link from "next/link";
import { collections } from "../lib/collections";
import Arrow from "./Arrow";

export default function CollectionLinks({
  featured = false,
  includeArchive = false,
}: {
  featured?: boolean;
  includeArchive?: boolean;
}) {
  const selected = featured
    ? collections.slice(0, includeArchive ? 2 : 3)
    : collections;
  const items = selected.map(({ name, slug, description }) => ({
    name,
    href: "/collections/" + slug,
    description,
  }));
  if (includeArchive)
    items.push({
      name: "Complete poetry archive",
      href: "/poetry",
      description:
        "Search every published poem by title, theme, or a line you remember.",
    });
  return (
    <div className="collection-links">
      {items.map((collection) => (
        <article key={collection.href}>
          <h3>
            <Link href={collection.href}>
              {collection.name}
              <Arrow />
            </Link>
          </h3>
          <p>{collection.description}</p>
        </article>
      ))}
    </div>
  );
}
