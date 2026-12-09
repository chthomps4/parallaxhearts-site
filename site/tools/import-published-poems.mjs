import { readFile, writeFile, rename, open, rm } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { isPublished, validatePoems } from "../content/poetry.mjs";

const [input, option, ...extra] = process.argv.slice(2);
if (!input || (option && option !== "--apply") || extra.length) {
  throw new Error(
    "Usage: npm run poetry:import -- reviewed-file.json [--apply]",
  );
}
const destination = fileURLToPath(
  new URL("../content/poems.json", import.meta.url),
);
const apply = option === "--apply";
const entries = validatePoems(
  JSON.parse(await readFile(resolve(input), "utf8")),
);
const lockPath = destination + ".lock";
const temp = join(dirname(destination), ".poems-" + randomUUID() + ".tmp");
const lock = apply ? await open(lockPath, "wx") : null;
try {
  const catalog = validatePoems(
    JSON.parse(await readFile(destination, "utf8")),
  );
  let added = 0;
  let matched = 0;
  for (const entry of entries) {
    if (
      !isPublished(entry) ||
      !entry.facebook?.some((ref) => ref.id && ref.url)
    ) {
      throw new Error(
        entry.slug +
          ": attach a verified Facebook post and approved published text",
      );
    }
    const existing = catalog.find((p) => p.slug === entry.slug);
    if (existing) {
      if (!isDeepStrictEqual(existing, entry))
        throw new Error(
          entry.slug +
            ": existing entry differs. Review the edition and publication links explicitly.",
        );
      matched++;
      continue;
    }
    const duplicate = catalog.find(
      (p) => p.evidence?.bodySha256 === entry.evidence.bodySha256,
    );
    if (duplicate)
      throw new Error(
        entry.slug + ": same text already exists at " + duplicate.slug,
      );
    catalog.push(entry);
    added++;
  }
  validatePoems(catalog);
  if (apply && added) {
    await writeFile(temp, JSON.stringify(catalog, null, 2) + "\n", {
      flag: "wx",
    });
    await rename(temp, destination);
  }
  console.log(
    (apply ? "Applied" : "Dry run") +
      ": " +
      added +
      " new, " +
      matched +
      " already matched.",
  );
} finally {
  if (lock) {
    await rm(temp, { force: true });
    await lock.close();
    await rm(lockPath);
  }
}
