import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, defaultKeywords } from "../lib/seo";
import { getStoryAsset } from "../lib/story-assets";

const pageTitle = "Visuals | What the Town Keeps";
const pageDescription =
  "A visual archive for What the Town Keeps: Vallen imagery, graphic novel atmosphere, album-world stills, and rain-soaked cinematic scenes.";
const pageUrl = absoluteUrl("/visuals");
const visualsHeroAsset = getStoryAsset("story-world");
const previewImage = absoluteUrl(visualsHeroAsset.src);

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    ...defaultKeywords,
    "What the Town Keeps visuals",
    "Vallen imagery",
    "Parallax Hearts art",
    "graphic novel atmosphere",
    "cinematic story world",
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
        url: previewImage,
        width: visualsHeroAsset.width,
        height: visualsHeroAsset.height,
        alt: "What the Town Keeps visual archive",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [previewImage],
  },
};

const visualCards = [
  {
    title: "Vallen atmosphere",
    text: "Rain, rail lines, warm windows, old rooms, dusk streets, and the weathered surfaces that carry the story world.",
    asset: getStoryAsset("hero-vallen-arrival"),
    alt: "Rainy Vallen atmosphere from What the Town Keeps",
    href: "/project",
    label: "Enter the story world",
  },
  {
    title: "Graphic novel panels",
    text: "The visual-novel side of What the Town Keeps, beginning with Chapter One — Ballast.",
    asset: getStoryAsset("graphic-novel-hub"),
    alt: "Graphic novel atmosphere for What the Town Keeps",
    href: "/graphic-novel",
    label: "Open the graphic novel",
  },
  {
    title: "Music-world imagery",
    text: "Images connected to the album, lyrics, reels, support posts, and the cinematic language around Parallax Hearts.",
    asset: getStoryAsset("story-world"),
    alt: "Parallax Hearts music-world image archive",
    href: "/music",
    label: "Listen to the album",
  },
];

export default function VisualsPage() {
  return (
    <main className="crown-edition">
      <div className="edition-container">
        <header className="edition-intro">
          <Link className="eyeline" href="/project">
            What the Town Keeps
          </Link>
          <h1>
            The visual <em>archive</em>
          </h1>
          <p>
            Vallen in images, from the first panels of Ballast to the streets
            and windows behind the record.
          </p>
        </header>
        <div className="visual-gallery">
          {visualCards.map((card) => (
            <figure key={card.href}>
              <Image
                src={card.asset.src}
                alt={card.alt}
                width={card.asset.width}
                height={card.asset.height}
                sizes="(max-width: 760px) 90vw, 52vw"
              />
              <figcaption>
                <h2>{card.title}</h2>
                <p>{card.text}</p>
                <Link href={card.href}>{card.label}</Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
}
