import type { PublicPoem } from "./poetry";

export const collections = [
  {
    slug: "women-of-the-moon",
    name: "Women of the Moon",
    description:
      "Women keep their own hours here. The moon turns up at the kitchen window, at the shoreline, and on the way home.",
    order: [
      "women-of-the-moon",
      "she-keeps-her-own-tides",
      "a-woman-in-her-own-orbit",
      "the-soft-power-of-her-no",
      "vesper",
      "the-unclosed-circle",
      "dark-moon",
    ],
  },
  {
    slug: "the-things-we-choose",
    name: "The Things We Choose",
    description:
      "Eight poems about wit, curiosity, attraction, and the pleasure of another person’s company. Four pairs bring the poems into conversation with original Parallax Hearts instrumentals.",
    order: [
      "the-dictionary-as-witness",
      "her-mouth-two-ways",
      "her-whole-day",
      "the-measure",
      "a-highly-specialized-trade",
      "an-extremely-important-appointment",
      "a-small-correction",
      "nothing-to-report",
    ],
  },
  {
    slug: "the-sovereign",
    name: "The Sovereign",
    description:
      "Four women and four small acts of self-possession. Read the sequence in its original Facebook order.",
    order: ["the-rings", "the-queens-anger", "half-a-moon", "low-tide"],
  },
  {
    slug: "collection-ii",
    name: "Crown of Phases — Collection II",
    description:
      "A folding chair, a tuning ear, a diagram on a page. Twelve poems follow the point where a measurement gives way to a human detail.",
    order: [],
  },
  {
    slug: "the-unclaimed-sky",
    name: "The Unclaimed Sky",
    description:
      "Fables, geometry, and the occasional interruption from the woman whose story is being told.",
    order: [],
  },
  {
    slug: "the-human-light",
    name: "The Human Light",
    description: "Poems about the things people notice, mend, and pass along.",
    order: [],
  },
  {
    slug: "the-human-constellations",
    name: "The Human Constellations",
    description:
      "Conversations, changes of perspective, and unexpected connections.",
    order: [],
  },
  {
    slug: "the-red-hours",
    name: "The Red Hours",
    description:
      "Women of the Moon poems about the body, memory, and inheritance.",
    order: [],
  },
  {
    slug: "the-small-and-the-sacred",
    name: "The Small and the Sacred",
    description: "Short poems that find room for a life in an ordinary object.",
    order: [],
  },
  {
    slug: "the-weight-of-loving-freely",
    name: "The Weight of Loving Freely",
    description:
      "Five poems about the work of staying open when affection and certainty keep different hours.",
    order: [
      "the-moon-has-a-calendar",
      "the-roots-underneath",
      "load-bearing",
      "the-terms-we-never-signed",
      "the-exit-i-havent-taken",
    ],
  },
];

export function collectionWorks(
  collection: (typeof collections)[number],
  poems: PublicPoem[],
) {
  const position = (slug: string) => {
    const rank = collection.order.indexOf(slug);
    return rank < 0 ? Infinity : rank;
  };
  return poems
    .filter((p) => p.collections.includes(collection.name))
    .sort(
      (a, b) =>
        position(a.slug) - position(b.slug) ||
        a.title.localeCompare(b.title, "en"),
    );
}
export function collectionHref(name: string) {
  const collection = collections.find((c) => c.name === name);
  return collection ? "/collections/" + collection.slug : "/crown-of-phases";
}

export function companionScores(poems: PublicPoem[]) {
  const sequence = collections.find((c) => c.slug === "the-things-we-choose")!;
  const pairs = new Map<
    string,
    { title: string; url: string; poems: PublicPoem[] }
  >();
  for (const poem of collectionWorks(sequence, poems)) {
    for (const track of poem.music) {
      const pair = pairs.get(track.url) || {
        title: track.title,
        url: track.url,
        poems: [],
      };
      pair.poems.push(poem);
      pairs.set(track.url, pair);
    }
  }
  return Array.from(pairs.values());
}
