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
