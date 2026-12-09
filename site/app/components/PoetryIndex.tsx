import Link from "next/link";
import type { PublicPoem } from "../lib/poetry";
import ArchiveFilters from "./ArchiveFilters";
import PoemCard from "./PoemCard";

export type ArchiveQuery = Record<string, string | string[] | undefined>;
const normalize = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .toLocaleLowerCase("en")
    .replace(/\s+/g, " ")
    .trim();
export default function PoetryIndex({
  poems,
  query,
}: {
  poems: PublicPoem[];
  query: ArchiveQuery;
}) {
  const param = (name: string) =>
    typeof query[name] === "string" ? (query[name] as string) : "";
  const values = Object.fromEntries(
    ["q", "theme", "collection", "form", "sort"].map((k) => [k, param(k)]),
  );
  const term = normalize(values.q);
  const filtered = poems.filter(
    (p) =>
      (!values.theme || p.themes.includes(values.theme)) &&
      (!values.collection || p.collections.includes(values.collection)) &&
      (!values.form || p.form === values.form) &&
      (!term ||
        normalize([p.title, ...p.poemLines, p.summary].join(" ")).includes(
          term,
        )),
  );
  filtered.sort((a, b) => {
    const dates = (a.displayDate || "").localeCompare(b.displayDate || "");
    return (
      (values.sort === "title"
        ? 0
        : values.sort === "oldest"
          ? dates
          : -dates) || a.title.localeCompare(b.title, "en")
    );
  });
  const perPage = 18;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.min(
    pages,
    Math.max(1, Number.parseInt(param("page"), 10) || 1),
  );
  const url = (n: number) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(values)) if (v) params.set(k, v);
    if (n > 1) params.set("page", String(n));
    return "/poetry" + (params.size ? "?" + params : "");
  };
  const facet = (
    name: string,
    label: string,
    all: string,
    items: string[],
  ) => ({
    name,
    label,
    options: [
      { value: "", label: all },
      ...Array.from(new Set(items))
        .sort()
        .map((s) => ({ value: s, label: s })),
    ],
  });
  const choices = [
    facet(
      "theme",
      "Theme",
      "All themes",
      poems.flatMap((p) => p.themes),
    ),
    facet(
      "collection",
      "Collection",
      "All collections",
      poems.flatMap((p) => p.collections),
    ),
    facet(
      "form",
      "Form",
      "All forms",
      poems.map((p) => p.form),
    ),
    {
      name: "sort",
      label: "Sort",
      options: [
        { value: "", label: "Latest first" },
        { value: "oldest", label: "Oldest first" },
        { value: "title", label: "Title A–Z" },
      ],
    },
  ];
  return (
    <>
      <ArchiveFilters values={values} choices={choices} />
      <div className="archive-status">
        <p role="status">
          {filtered.length} {filtered.length === 1 ? "poem" : "poems"}
          {pages > 1 ? " · Page " + page + " of " + pages : ""}
        </p>
      </div>
      <h2 className="visually-hidden">Poems</h2>
      <div className="poem-grid">
        {filtered.slice((page - 1) * perPage, page * perPage).map((p) => (
          <PoemCard poem={p} key={p.slug} />
        ))}
      </div>
      {!filtered.length && (
        <p className="reading-note">
          No poems matched. Try a shorter phrase or clear the filters.
        </p>
      )}
      {pages > 1 && (
        <nav className="page-turn" aria-label="Archive pagination">
          {page > 1 && (
            <Link href={url(page - 1)} rel="prev">
              ← Previous page
            </Link>
          )}
          {page < pages && (
            <Link href={url(page + 1)} rel="next">
              Next page →
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
