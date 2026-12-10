"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  values: Record<string, string>;
  choices: {
    name: string;
    label: string;
    options: { value: string; label: string }[];
  }[];
};
export default function ArchiveFilters({ values, choices }: Props) {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  function cancel() {
    if (timer.current) clearTimeout(timer.current);
  }
  useEffect(() => {
    const handleBack = () => {
      const url = new URLSearchParams(location.search);
      const form = formRef.current;
      if (!form) return;
      for (const field of Array.from(form.elements)) {
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLSelectElement
        )
          field.value = url.get(field.name) || "";
      }
    };
    window.addEventListener("popstate", handleBack);
    return () => {
      cancel();
      window.removeEventListener("popstate", handleBack);
    };
  }, []);
  function navigate(form: HTMLFormElement) {
    const query = new URLSearchParams();
    for (const [key, value] of new FormData(form))
      if (typeof value === "string" && value.trim())
        query.set(key, value.trim());
    router.replace("/poetry" + (query.size ? "?" + query.toString() : ""), {
      scroll: false,
    });
  }
  return (
    <form
      className="archive-controls"
      method="get"
      action="/poetry"
      ref={formRef}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        cancel();
        navigate(e.currentTarget);
      }}
      onChange={(e) => {
        cancel();
        const form = e.currentTarget;
        timer.current = setTimeout(
          () => navigate(form),
          e.target instanceof HTMLInputElement ? 300 : 0,
        );
      }}
    >
      <div className="archive-search-row">
        <label className="search-field" htmlFor="poetry-search">
          Find a poem
          <input
            type="search"
            id="poetry-search"
            name="q"
            defaultValue={values.q}
            placeholder="A title, a word, a line…"
          />
        </label>
        <button type="submit">Search</button>
      </div>
      <details
        className="archive-facets"
        open={
          choices.some((choice) => Boolean(values[choice.name])) || undefined
        }
      >
        <summary>Filters &amp; sort</summary>
        <div className="facet-grid">
          {choices.map((c) => (
            <label key={c.name} htmlFor={"poetry-" + c.name}>
              <span id={"poetry-label-" + c.name}>{c.label}</span>
              <select
                aria-labelledby={"poetry-label-" + c.name}
                id={"poetry-" + c.name}
                name={c.name}
                defaultValue={values[c.name]}
              >
                {c.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </details>
      {Object.values(values).some(Boolean) && (
        <Link
          className="clear-filters"
          href="/poetry"
          scroll={false}
          onClick={() => {
            cancel();
            for (const field of Array.from(formRef.current?.elements || [])) {
              if (
                field instanceof HTMLInputElement ||
                field instanceof HTMLSelectElement
              )
                field.value = "";
            }
          }}
        >
          Clear filters
        </Link>
      )}
    </form>
  );
}
