import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditRoutes } from "./audit-config.mjs";
import { startNextServer } from "./next-server.mjs";

const server = await startNextServer();
const failures = [];
const crownPage = "https://www.facebook.com/Crownofphases/";
const musicPage = "https://www.facebook.com/ParallaxHearts/";
const crownSite = "https://crownofphases.space/";
const album = "https://soundcloud.com/parallax-hearts/sets/what-the-town-keeps";
const destinations = new Map([
  ["/", ["/music", "/project", album, "/graphic-novel/chapter-one/page-001", crownSite]],
  ["/crown-of-phases", [crownPage]],
  ["/poetry", [crownPage]],
  ["/collections", [crownPage]],
  ["/author/chad-t", [crownPage]],
  ["/quotes", [crownPage]],
  ["/music", [musicPage, album]],
  ["/contact", [crownPage, musicPage]],
  ["/shop", ["https://ko-fi.com/parallaxhearts/shop"]],
  [
    "/book",
    ["mailto:chad@parallaxhearts.org?subject=Dispatches%20from%20Vallen"],
  ],
]);
const poems = JSON.parse(
  readFileSync(new URL("../content/poems.json", import.meta.url), "utf8"),
);
for (const poem of poems) {
  const originals = (poem.facebook ?? []).flatMap((publication) =>
    publication.url ? [publication.url] : [],
  );
  destinations.set("/poetry/" + poem.slug, [crownPage, ...originals]);
}

try {
  for (const [name, pathname] of auditRoutes) {
    const response = await fetch(`${server.url}${pathname}`);
    const html = await response.text();
    const h1Count = (html.match(/<h1(?:\s|>)/gi) ?? []).length;

    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
    for (const href of destinations.get(pathname) ?? []) {
      const encoded = href.replaceAll("&", "&amp;");
      if (!main.includes('href="' + encoded + '"'))
        failures.push(`${pathname}: missing content link ${href}`);
    }
    if (pathname === "/") {
      const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i)?.[1] ?? "";
      for (const href of [crownPage, musicPage, "/crown-of-phases", "/poetry", "/collections"]) {
        if (!footer.includes('href="' + href + '"'))
          failures.push(`Homepage footer missing ${href}`);
      }
    }
    if (response.status !== 200) {
      failures.push(`${name}: expected 200, received ${response.status}.`);
    }
    if (!response.headers.get("content-type")?.includes("text/html")) {
      failures.push(`${name}: response is not HTML.`);
    }
    if (h1Count !== 1) {
      failures.push(`${name}: expected one h1, found ${h1Count}.`);
    }
  }

  const linkinatorCli = resolve("node_modules/linkinator/build/src/cli.js");
  // This crawler excludes ALL external URLs. A managed outbound proxy cannot
  // reach the local test server. Remove proxy selectors only for this child;
  // do not change the parent environment or any external-request tooling.
  const localEnvironment = { ...process.env };
  for (const name of [
    "HTTP_PROXY",
    "HTTPS_PROXY",
    "http_proxy",
    "https_proxy",
    "ALL_PROXY",
    "all_proxy",
  ])
    delete localEnvironment[name];
  const exitCode = await new Promise((resolveExit, reject) => {
    const child = spawn(
      process.execPath,
      [
        linkinatorCli,
        server.url,
        "--recurse",
        "--check-fragments",
        "--skip",
        "^(?:mailto:|https?://(?!127\\.0\\.0\\.1(?::\\d+)?/))",
      ],
      { stdio: "inherit", env: localEnvironment },
    );

    child.once("error", reject);
    child.once("exit", (code) => resolveExit(code ?? 1));
  });

  if (exitCode !== 0) failures.push(`Linkinator exited ${exitCode}.`);
} finally {
  await server.close();
}

if (failures.length) {
  console.error("Route and link audit failures:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(
    `${auditRoutes.length} routes and all reachable internal links passed.`,
  );
}
