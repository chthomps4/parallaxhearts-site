import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "../components/JsonLd";
import { companionBook } from "../lib/book";
import {
  absoluteUrl,
  breadcrumbSchema,
  contactEmail,
  defaultKeywords,
} from "../lib/seo";
import { getStoryAsset } from "../lib/story-assets";

const bookAsset = getStoryAsset("field-notes");
const pageTitle = "Book | Parallax Hearts";
const pageDescription =
  "Follow the forthcoming companion book from the world of What the Town Keeps, alongside the Parallax Hearts album and visual-novel archive.";
const pageUrl = absoluteUrl(companionBook.route);

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    ...defaultKeywords,
    "Parallax Hearts book",
    "What the Town Keeps companion book",
    "Vallen story",
    "album companion book",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "Parallax Hearts",
    images: [
      {
        url: bookAsset.src,
        width: bookAsset.width,
        height: bookAsset.height,
        alt: "Field notes from the forthcoming Parallax Hearts companion book",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [bookAsset.src],
  },
};

export default function BookPage() {
  return (
    <main className="crown-edition">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book", path: companionBook.route },
        ])}
      />
      <div className="edition-container">
        <header className="book-spread">
          <div>
            <Link href="/project" className="eyeline">
              What the Town Keeps
            </Link>
            <h1>
              The companion <em>book</em>
            </h1>
            <p>
              A longer road through Vallen. The forthcoming book follows the
              same town as the Parallax Hearts album and the illustrated story.
            </p>
            <a href="#book-details">Publication details</a>
          </div>
          <Image
            src={bookAsset.src}
            alt={bookAsset.alt}
            width={bookAsset.width}
            height={bookAsset.height}
            sizes="(max-width: 760px) 90vw, 42vw"
            priority
          />
        </header>
        <div className="work-directory">
          <section id="book-details">
            <h2>Publication details</h2>
            <dl className="edition-record">
              {companionBook.confirmedDetails.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="dispatches">
            <h2>Dispatches from Vallen</h2>
            <p>Write to Chad T. to request book and story updates.</p>
            <a
              href={`mailto:${contactEmail}?subject=Dispatches%20from%20Vallen`}
            >
              Request updates by email
            </a>
            <Link href="/graphic-novel/chapter-one/page-001">
              Read the visual novel
            </Link>
            <Link href="/music">Explore the album</Link>
          </section>
        </div>
      </div>
    </main>
  );
}
