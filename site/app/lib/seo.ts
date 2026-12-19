import type { Metadata } from "next";

export const SITE_URL = "https://www.parallaxhearts.org";
export const SITE_NAME = "Parallax Hearts";
export const DEFAULT_OG_IMAGE = "/opengraph-image";
export const contactEmail = "chad@parallaxhearts.org";

export const crownSite = "https://crownofphases.space/";
export const crownFacebook = "https://www.facebook.com/Crownofphases/";

export const socialLinks = {
  musicFacebook: "https://www.facebook.com/ParallaxHearts/",
  instagram: "https://www.instagram.com/parallax_hearts/",
  youtube: "https://www.youtube.com/@parallaxhearts-u7q",
  koFi: "https://ko-fi.com/parallaxhearts",
  koFiShop: "https://ko-fi.com/parallaxhearts/shop",
  soundCloud: "https://soundcloud.com/parallax-hearts",
  townAlbum: "https://soundcloud.com/parallax-hearts/sets/what-the-town-keeps",
  spotifyArtist: "https://open.spotify.com/artist/1uXe54JSCpt1tHjE82zp6b",
  spotifyPlaylist: "https://open.spotify.com/playlist/6jB3kXIOJFWXxEoun1UAVi",
};

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  keywords?: string[];
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  type = "website",
  keywords = [],
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    authors: [{ name: "Chad T.", url: absoluteUrl("/author/chad-t") }],
    alternates: {
      canonical: url,
      types: { "application/rss+xml": absoluteUrl("/poetry/feed.xml") },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const defaultKeywords = [
  "Parallax Hearts",
  "Crown of Phases",
  "poetry",
  "writing and visual storytelling",
  "sacred geometry",
  "What the Town Keeps",
  "Vallen",
  "cinematic acoustic alternative",
  "independent music",
  "visual novel",
  "graphic novel",
  "story world",
  "literary music project",
];

export function musicGroupSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: SITE_NAME,
    url: SITE_URL,
    image: absoluteUrl("/images/music-listen.jpg"),
    sameAs: [
      socialLinks.musicFacebook,
      socialLinks.instagram,
      socialLinks.youtube,
      socialLinks.koFi,
      socialLinks.soundCloud,
      socialLinks.spotifyArtist,
    ],
    album: {
      "@type": "MusicAlbum",
      name: "What the Town Keeps",
      url: absoluteUrl("/music"),
      byArtist: {
        "@type": "MusicGroup",
        name: SITE_NAME,
      },
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function creativeWorkSchema({
  name,
  description,
  path,
  image,
}: {
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "CreativeWork",
      name: "What the Town Keeps",
      url: absoluteUrl("/graphic-novel"),
    },
    creator: {
      "@type": "MusicGroup",
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(image ? { image: absoluteUrl(image) } : {}),
  };
}

export function musicAlbumSchema(
  tracks: {
    title: string;
    href: string;
    connection: string;
    slug: string;
    listenUrl?: string;
  }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: "What the Town Keeps",
    url: absoluteUrl("/music"),
    image: absoluteUrl("/images/music-listen.jpg"),
    byArtist: {
      "@type": "MusicGroup",
      name: SITE_NAME,
      url: SITE_URL,
    },
    track: tracks.map((track, index) => ({
      "@type": "MusicRecording",
      position: index + 1,
      name: track.title,
      description: track.connection,
      url: absoluteUrl("/music#" + track.slug),
      ...(track.listenUrl && { sameAs: track.listenUrl }),
      byArtist: {
        "@type": "MusicGroup",
        name: SITE_NAME,
        url: SITE_URL,
      },
      inAlbum: {
        "@type": "MusicAlbum",
        name: "What the Town Keeps",
      },
    })),
  };
}

export function authorEntity() {
  return {
    "@type": "Person",
    "@id": absoluteUrl("/author/chad-t") + "#person",
    name: "Chad T.",
    url: absoluteUrl("/author/chad-t"),
  };
}
export function publisherEntity() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/") + "#publisher",
    name: SITE_NAME,
    url: absoluteUrl("/"),
  };
}
