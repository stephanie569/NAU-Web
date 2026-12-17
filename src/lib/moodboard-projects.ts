export type MoodboardProject = {
  slug: string;
  name: string;
  cardTitle: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
};

export const moodboardProjects: MoodboardProject[] = [
  {
    slug: "gonggar-sports",
    name: "Gonggar",
    cardTitle: "Gonggar",
    excerpt: "If Gonggar Sports hired me",
  },
  {
    slug: "american-vintage",
    name: "American Vintage",
    cardTitle: "American Vintage",
    excerpt: "Visual direction and references for American Vintage.",
  },
  {
    slug: "gregory",
    name: "Gregory",
    cardTitle: "Gregory",
    excerpt: "Visual direction and references for Gregory.",
  },
  {
    slug: "explorers",
    name: "Explorers",
    cardTitle: "Explorers",
    excerpt: "Explorers You Should Know — Series about the ocean history and the greatest explorers.",
  },
];

export function getMoodboardProject(slug: string) {
  return moodboardProjects.find((project) => project.slug === slug);
}

export const nanoSeries = {
  name: "worth the wear.",
  line: "patagonia nano puff — a 10-part UGC series",
  episodes: [
    "the real price.",
    "one jacket, five lives.",
    "the repair test.",
    "will it fit?",
    "who shouldn't buy it?",
    "buy once, cry once.",
    "the weather has opinions.",
    "what's actually inside?",
    "30 days, one jacket.",
    "would i buy it again?",
  ],
};

export type SeriesEpisodeSeed = {
  title: string;
  idea?: string;
  script?: string;
  cover?: string;
};

export const explorersSeries = {
  name: "Explorers You Should Know",
  line: "Series about the ocean history and the greatest explorers",
  cover: "/images/moodboard/projects/explorers-cover.png",
  coverAlt: "Diver and submersible silhouetted against the bright ocean surface.",
  episodes: [
    {
      title: "William Beebe",
      cover: "/images/moodboard/projects/explorers-ep1-thumbnail.png",
      idea: "Half a mile under the ocean in a metal ball — the first biologist to see deep-sea life alive.",
      script: `Welcome to Explorers You Should Know, the Series about the ocean history and the greatest explorers.
This man went half a mile under the ocean in a metal ball, and it changed science forever.
William Beebe chased wild places his whole life.
But one question obsessed him: what actually lives in the deep?
Before him, we knew it only from dead things in nets.
So with engineer Otis Barton, he built the Bathysphere.
Two men, oxygen, a telephone.
In 1934, they sank 923 metres down.
Deeper than anyone, ever.
Beebe became the first biologist to see deep-sea animals alive.
He had spent years learning the water in a copper helmet.
Every expedition was training for that one dive.
Galapagos, jungles, oceans.
He went where life was strange.
His Guiana jungle lab is where the obsession started.
At eighteen, already collecting specimens like a man possessed.
The Bronx Zoo made him bird curator.
He chose the abyss instead.
He filmed underwater before almost anyone.
He wanted us to see it.
Barton later went deeper.
But Beebe opened the door.
Down there, he reported fish carrying their own light.
The darkness was alive.
Episode 2: the woman who trained sharks.
But first, tell me: would you get in that ball?`,
    },
    { title: "Episode 2" },
    { title: "Episode 3" },
    { title: "Episode 4" },
    { title: "Episode 5" },
    { title: "Episode 6" },
    { title: "Episode 7" },
    { title: "Episode 8" },
    { title: "Episode 9" },
    { title: "Episode 10" },
  ] satisfies SeriesEpisodeSeed[],
};
