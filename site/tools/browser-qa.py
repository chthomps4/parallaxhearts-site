"""Local-only review/public regression checks. Requires Python Playwright and Chromium.

Start the public production app at 127.0.0.1:3001 and `npm run preview:poetry
-- --production` at 127.0.0.1:3002 first. No external destinations are opened.
"""
import json
import os
import sys
from datetime import datetime
from zoneinfo import ZoneInfo
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(os.environ.get("PARALLAX_QA_OUTPUT", str(ROOT / "docs/screenshots/after")))
OUT.mkdir(parents=True, exist_ok=True)
PUBLIC = "http://127.0.0.1:3001"
REVIEW = "http://127.0.0.1:3002"
CROWN_SITE = "https://crownofphases.space/"
POEMS = json.loads((ROOT / "content/poems.json").read_text())
QUOTES = json.loads((ROOT / "content/quotes.json").read_text())
TODAY = datetime.now(ZoneInfo("America/New_York")).date().isoformat()
def is_published(item):
    return item["status"] == "published" and item["textVerified"] and item["publishedAt"] and item["publishedAt"] <= TODAY
ROUTES = ["/", "/crown-of-phases", "/poetry", "/poetry/a-minor-correction", "/poetry/the-unscheduled-coronation", "/poetry/the-golden-section", "/music", "/project", "/about", "/contact", "/shop", "/support", "/sacred-geometry", "/energy-healing", "/book", "/visuals", "/graphic-novel", "/graphic-novel/chapter-one", "/graphic-novel/chapter-one/page-001"]
rows = []
if QUOTES:
    ROUTES += ["/quotes", "/poetry/the-good-scissors", "/poetry/the-wrong-word"]
interactions = []
violations = []


def load_images(page):
    page.evaluate("""async () => {
      for (const image of document.images) image.loading = 'eager';
      await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
      await document.fonts.ready;
    }""")


def check_vallen_gallery(page):
    gallery = page.get_by_role("group", name="Scenes from Vallen")
    images = gallery.locator("img")
    expect(images).to_have_count(3)

    def expect_scene(number):
        expect(gallery.get_by_role("status")).to_contain_text(f"Scene {number} of 3.")
        for index in range(3):
            expect(images.nth(index)).to_have_css("opacity", "1" if index == number - 1 else "0")

    expect_scene(1)
    gallery.get_by_role("button", name="Previous scene").click()
    expect_scene(3)
    next_scene = gallery.get_by_role("button", name="Next scene")
    next_scene.click()
    expect_scene(1)
    next_scene.press("Enter")
    expect_scene(2)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH", "/usr/bin/chromium"), args=["--no-sandbox"])
    for width in ([] if "--interactions-only" in sys.argv else [int(value) for value in os.environ.get("PARALLAX_QA_WIDTHS", "375,430,768,1024,1440").split(",")]):
        context = browser.new_context(viewport={"width": width, "height": 960}, device_scale_factor=1)
        page = context.new_page()
        for route in ROUTES:
            errors = []
            handler = lambda error: errors.append(str(error))
            page.on("pageerror", handler)
            response = page.goto(REVIEW + route, wait_until="networkidle")
            load_images(page)
            row = dict(route=route, width=width, status=response.status, h1=page.locator("h1").count(), overflow=page.evaluate("document.documentElement.scrollWidth > innerWidth"), brokenImages=page.locator("img").evaluate_all("imgs => imgs.filter(i => !i.naturalWidth).map(i => i.src)"), errors=errors, title=page.title())
            assert row["status"] == 200 and row["h1"] == 1 and not row["overflow"] and not row["brokenImages"] and not errors, row
            assert page.locator("body > header").count() == 1, route
            page.screenshot(path=str(OUT / ((route.strip("/").replace("/", "-") or "home") + f"-{width}.png")), full_page=True)
            rows.append(row)
            page.remove_listener("pageerror", handler)
        context.close()
        print(f"Responsive screenshots/checks: {width}px PASS", flush=True)

    context = browser.new_context(viewport={"width": 1440, "height": 960}, permissions=["clipboard-read", "clipboard-write"])
    page = context.new_page()
    # Every staged poem uses the native template; only approved releases are public.
    for poem in POEMS:
        if not poem["poemLines"]:
            continue
        route = "/poetry/" + poem["slug"]
        response = page.goto(REVIEW + route, wait_until="networkidle")
        assert response.status == 200, route
        assert "noindex" in page.locator('meta[name="robots"]').get_attribute("content"), route
        actual = "\n\n".join(page.locator(".poem-stanza").all_text_contents())
        assert actual == "\n".join(poem["poemLines"]), poem["title"]
        assert page.locator('link[rel="canonical"]').get_attribute("href") == "https://www.parallaxhearts.org" + route
        assert page.locator('meta[property="og:image"]').first.get_attribute("content") == "https://www.parallaxhearts.org" + (poem["shareImage"] or route + "/opengraph-image")
        assert "sourceNotes" not in page.content() and poem["sourceNotes"] not in page.content()
        assert page.get_by_role("button", name="Share poem", exact=True).count() == 0
        image = context.request.get(REVIEW + route + "/opengraph-image")
        assert image.status == 200 and "image/png" in image.headers.get("content-type", ""), route
        public = context.request.get(PUBLIC + route)
        expected_status = 200 if is_published(poem) else 404
        assert public.status == expected_status, route
        assert context.request.get(PUBLIC + route + "/opengraph-image").status == expected_status, route
        assert "sourceNotes" not in public.text(), route
    interactions.append("Every poem matches stored text; canonical/social metadata and public visibility match its approval state")

    for route in ["/", "/crown-of-phases", "/poetry", "/sitemap.xml"]:
        response = context.request.get(PUBLIC + route)
        assert response.status == 200, route
    sitemap = context.request.get(PUBLIC + "/sitemap.xml").text()
    for poem in POEMS:
        assert (("/poetry/" + poem["slug"]) in sitemap) == bool(is_published(poem))
    assert ("/quotes" in sitemap) == any(is_published(quote) for quote in QUOTES)
    for route in ["/content/poems.json", "/content/quotes.json", "/content/sources/new-poems-review.md", "/content/sources/new-quotes-review.md", "/content/sources/collection-ii.md", "/docs/site-audit-2026-11.md", "/poetry/not-an-approved-poem"]:
        assert context.request.get(PUBLIC + route).status == 404
    interactions.append("Approved sitemap entries present; internal files and unknown poem remain inaccessible")
    page.goto(PUBLIC, wait_until="networkidle")
    main = page.get_by_role("main")
    expect(main.get_by_role("heading", level=1)).to_have_text("Parallax Hearts")
    check_vallen_gallery(page)
    nav = page.get_by_role("navigation", name="Primary navigation")
    expect(nav.get_by_role("link", name="Crown of Phases", exact=True)).to_have_attribute("href", CROWN_SITE)
    expect(main.get_by_role("link", name="Visit crownofphases.space")).to_have_attribute("href", CROWN_SITE)
    for label, path in [
        ("Listen to the music", "/music"),
        ("Enter Vallen", "/project"),
        ("Read chapter one", "/graphic-novel/chapter-one/page-001"),
    ]:
        link = main.get_by_role("link", name=label, exact=True)
        expect(link).to_have_attribute("href", path)
        link.click()
        page.wait_for_url(PUBLIC + path)
        page.goto(PUBLIC, wait_until="networkidle")
    interactions.append("Parallax Hearts gallery, music, Vallen, visual novel and Crown site destinations PASS")

    page.get_by_role("contentinfo").get_by_role("link", name="First readings").click()
    page.wait_for_url(PUBLIC + "/crown-of-phases")
    page.locator("h3").get_by_role("link", name="One Ticket", exact=True).click()
    page.wait_for_url(PUBLIC + "/poetry/one-ticket")
    assert page.url == PUBLIC + "/poetry/one-ticket"
    assert page.locator("h1").inner_text() == "One Ticket"
    page.get_by_role("button", name="Copy link", exact=True).click()
    assert page.evaluate("navigator.clipboard.readText()") == "https://www.parallaxhearts.org/poetry/one-ticket"
    page.evaluate("Object.defineProperty(navigator, 'share', {configurable: true, value: async (data) => {window.__shared = data}})")
    page.get_by_role("button", name="Share poem", exact=True).click()
    assert page.evaluate("window.__shared.url") == "https://www.parallaxhearts.org/poetry/one-ticket"
    page.goto(PUBLIC)
    page.keyboard.press("Tab")
    assert page.get_by_role("link", name="Skip to content").evaluate("e=>e===document.activeElement")
    page.keyboard.press("Enter")
    assert page.locator("#main-content").evaluate("e=>e===document.activeElement")
    interactions.append("First readings, One Ticket, canonical-link copy, stubbed native-share payload, and keyboard skip link PASS")

    page.goto(REVIEW + "/poetry", wait_until="networkidle")
    search = page.get_by_role("searchbox", name="Find a poem")
    search.fill("photography remains criminal")
    expect(page.locator(".poem-card")).to_have_count(1)
    expect(page.locator(".poem-card h3")).to_have_text("One Ticket")
    search.fill("does-not-exist-123")
    expect(page.locator(".poem-card")).to_have_count(0)
    expect(page.get_by_text("No poems matched.", exact=False)).to_be_visible()
    page.get_by_role("link", name="Clear filters").click()
    expect(page.locator(".poem-card")).to_have_count(min(18, len(POEMS)))
    page.locator(".archive-facets summary").click()
    page.get_by_label("Collection", exact=True).select_option("The Things We Choose")
    expected = [p for p in POEMS if "The Things We Choose" in p.get("collections", [])]
    expect(page.locator(".poem-card")).to_have_count(len(expected))
    page.get_by_label("Form", exact=True).select_option(expected[0]["form"])
    expect(page.locator(".poem-card")).to_have_count(sum(p["form"] == expected[0]["form"] for p in expected))
    interactions.append("Archive search, empty state, reset and combined filters PASS")

    page.goto(REVIEW + "/poetry/the-rings", wait_until="networkidle")
    page.get_by_role("button", name="Copy local review link").click()
    expect(page.get_by_role("status")).to_have_text("Link copied.")
    assert page.evaluate("navigator.clipboard.readText()") == REVIEW + "/poetry/the-rings"
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {configurable: true, value: undefined})")
    page.get_by_role("button", name="Copy local review link").click()
    expect(page.get_by_label("Poem link", exact=True)).to_have_value(REVIEW + "/poetry/the-rings")
    interactions.append("Review link clipboard and denied-clipboard manual fallback PASS")

    assert page.locator("body > header").get_by_role("link", name="Music", exact=True).count() == 1
    assert page.locator("body > header").get_by_role("link", name="Stories", exact=True).count() == 0
    page.goto(PUBLIC + "/music", wait_until="networkidle")
    assert page.locator(".track-list details").count() == 10
    page.locator("#ballast summary").click()
    expect(page.locator("#ballast .track-note")).to_be_visible()
    expect(page.locator("#ballast").get_by_role("link", name="Story thread")).to_have_attribute("href", "/graphic-novel/chapter-one/page-001")
    page.goto(PUBLIC + "/project", wait_until="networkidle")
    page.locator(".archive-details summary").click()
    expect(page.get_by_role("heading", name="The town as archive.")).to_be_visible()
    interactions.append("Primary navigation, preserved ten-track guide and expandable Vallen archive PASS")

    if QUOTES:
        assert context.request.get(PUBLIC + "/quotes").status == (200 if any(is_published(quote) for quote in QUOTES) else 404)
        page.goto(REVIEW + "/quotes", wait_until="networkidle")
        assert "noindex" in page.locator('meta[name="robots"]').get_attribute("content")
        for quote in QUOTES:
            expect(page.locator("#" + quote["slug"] + " blockquote p")).to_have_text(quote["text"])
        assert "socialCaption" not in page.content() and "sourceNotes" not in page.content()
        page.get_by_role("searchbox", name="Find a fragment").fill("tomatoes")
        expect(page.locator(".fragment-entry")).to_have_count(1)
        expect(page.locator(".fragment-entry h2")).to_have_text("The Earrings")
        page.get_by_role("button", name="Clear filters").click()
        page.get_by_label("Theme", exact=True).select_option("Sacred Geometry")
        expect(page.locator(".fragment-entry")).to_have_count(3)
        page.get_by_role("button", name="Clear filters").click()
        entry = page.locator("#the-first-point")
        entry.locator(".fragment-share summary").click()
        entry.get_by_role("button", name="Copy local review link").click()
        expect(entry.get_by_role("status")).to_have_text("Link copied.")
        assert page.evaluate("navigator.clipboard.readText()") == REVIEW + "/quotes#the-first-point"
        page.evaluate("Object.defineProperty(navigator, 'clipboard', {configurable: true, value: undefined})")
        entry.get_by_role("button", name="Copy local review link").click()
        expect(entry.get_by_label("Fragment link", exact=True)).to_have_value(REVIEW + "/quotes#the-first-point")
        interactions.append("Twenty exact fragments, search/theme/reset, stable local deep links, manual fallback and approved public visibility PASS")
        published_quotes = [quote for quote in QUOTES if is_published(quote)]
        if published_quotes:
            quote = published_quotes[0]
            page.goto(PUBLIC + "/quotes", wait_until="networkidle")
            entry = page.locator("#" + quote["slug"])
            entry.locator(".fragment-share summary").click()
            entry.get_by_role("button", name="Copy link to " + quote["title"], exact=True).click()
            expect(entry.get_by_role("status")).to_have_text("Link copied.")
            assert page.evaluate("navigator.clipboard.readText()") == "https://www.parallaxhearts.org/quotes#" + quote["slug"]
            page.evaluate("Object.defineProperty(navigator, 'share', {configurable: true, value: async (data) => {window.__shared = data}})")
            entry.get_by_role("button", name="Share fragment", exact=True).click()
            assert page.evaluate("window.__shared.url") == "https://www.parallaxhearts.org/quotes#" + quote["slug"]
            interactions.append("Public fragment canonical-link copy and native-share payload PASS; no message transmitted")

    page.goto(REVIEW + "/sacred-geometry", wait_until="networkidle")
    page.get_by_role("button", name="2. Shared space", exact=True).click()
    assert "vesica piscis" in page.locator(".geometry-construction figcaption").inner_text()
    page.get_by_role("button", name="3. Six around one", exact=True).click()
    assert page.locator(".geometry-construction svg circle").count() == 9
    assert page.get_by_role("button", name="3. Six around one", exact=True).get_attribute("aria-pressed") == "true"
    page.get_by_role("button", name="1. One circle", exact=True).click()
    assert page.locator(".geometry-construction svg circle").count() == 2
    interactions.append("Geometry construction steps/diagram/announced explanation PASS")

    # WCAG automated scan on changed primary journeys and preserved reader.
    axe = ROOT / "node_modules/axe-core/axe.min.js"
    for route in ["/", "/crown-of-phases", "/poetry", "/poetry/the-rings", "/sacred-geometry", "/energy-healing", "/about", "/contact", "/shop", "/support", "/music", "/project", "/quotes", "/poetry/the-good-scissors", "/graphic-novel/chapter-one/page-001"]:
        page.goto(REVIEW + route, wait_until="networkidle")
        load_images(page)
        page.add_script_tag(path=str(axe))
        result = page.evaluate("async () => (await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations")
        if result:
            violations.append({"route": route, "violations": [{"id": v["id"], "impact": v["impact"], "nodes": [{"target": n["target"], "summary": n.get("failureSummary")} for n in v["nodes"]]} for v in result]})

    # Exact concept viewport and individual section captures for visual comparison.
    page.set_viewport_size({"width": 1487, "height": 1058})
    page.goto(REVIEW, wait_until="networkidle")
    load_images(page)
    page.screenshot(path=str(OUT / "home-1487.png"), full_page=True)
    page.get_by_role("region", name="Parallax Hearts").screenshot(path=str(OUT / "hero-section.png"))
    page.get_by_role("region", name="Explore the work").screenshot(path=str(OUT / "explore-the-work.png"))
    context.close()

    mobile = browser.new_context(**p.devices["Pixel 5"], reduced_motion="reduce")
    page = mobile.new_page()
    page.goto(REVIEW, wait_until="networkidle")
    button = page.locator(".masthead-menu summary")
    button.click()
    links = page.get_by_role("navigation", name="Mobile navigation")
    expect(links).to_be_visible()
    page.keyboard.press("Tab")
    expect(links.get_by_role("link", name="Music", exact=True)).to_be_focused()
    expect(links.get_by_role("link", name="Crown of Phases", exact=True)).to_have_attribute("href", CROWN_SITE)
    page.keyboard.press("Escape")
    expect(links).to_be_hidden()
    expect(button).to_be_focused()
    button.click()
    links.get_by_role("link", name="Vallen", exact=True).click()
    page.wait_for_url(REVIEW + "/project")
    expect(links).to_be_hidden()
    page.goto(REVIEW + "/crown-of-phases", wait_until="networkidle")
    button.click()
    links.get_by_role("link", name="Poetry archive", exact=True).click()
    page.wait_for_url(REVIEW + "/poetry")
    expect(links).to_be_hidden()
    interactions.append("Pixel 5 emulation/reduced motion: menu focus, Escape, focus return, Vallen and poetry archive navigation reset PASS")
    mobile.close()
    browser.close()

summary = {"responsiveSummary": json.loads((OUT / "responsive-summary.json").read_text()) if (OUT / "responsive-summary.json").exists() else None, "responsive": rows, "interactions": interactions, "axeViolations": violations, "browser": "Playwright/system Chromium; Browser plugin unavailable"}
(OUT / "qa-results.json").write_text(json.dumps(summary, indent=2))
assert not violations, json.dumps(violations, indent=2)
print(json.dumps({"responsiveChecks": len(rows), "poemPages": len(POEMS), "interactions": interactions, "axeViolations": violations}, indent=2))
