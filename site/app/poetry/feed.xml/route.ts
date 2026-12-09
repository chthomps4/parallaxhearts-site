import { getPublishedPoems } from "../../lib/poetry";
import { absoluteUrl } from "../../lib/seo";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
export function GET() {
  const items = getPublishedPoems()
    .sort(
      (a, b) =>
        (b.displayDate || "").localeCompare(a.displayDate || "") ||
        a.title.localeCompare(b.title),
    )
    .map((p) => {
      const url = absoluteUrl("/poetry/" + p.slug);
      return (
        "<item><title>" +
        escapeXml(p.title) +
        "</title><dc:creator>Chad T.</dc:creator><link>" +
        url +
        "</link><guid>" +
        url +
        "</guid>" +
        (p.displayDate ? "<dc:date>" + p.displayDate + "</dc:date>" : "") +
        "<description>" +
        escapeXml(p.summary) +
        "</description></item>"
      );
    });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>Crown of Phases · Chad T.</title><link>' +
      absoluteUrl("/poetry") +
      "</link><description>Published poetry by Chad T.</description>" +
      items.join("") +
      "</channel></rss>",
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
