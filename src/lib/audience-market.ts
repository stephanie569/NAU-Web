import type { PersonaReference, SheetPersona } from "@/lib/moodboard-store";
import { mintPersonaCast } from "@/lib/persona-cast";

const REF = {
  igClimb: {
    title: "A session on the wall",
    place: "Instagram",
    kind: "Reel",
    url: "https://www.instagram.com/reel/DEpG-a1tGrQ/",
    image: "/images/moodboard/reels/ig-climb.jpg",
  },
  igFleece: {
    title: "Fleece she already wears",
    place: "Instagram",
    kind: "Reel",
    url: "https://www.instagram.com/reel/DE71vpavVXj/",
    image: "/images/moodboard/reels/ig-fleece.jpg",
  },
  igHike: {
    title: "Jackets for a day outside",
    place: "Instagram",
    kind: "Reel",
    url: "https://www.instagram.com/reel/DcHACfWoKbK/",
    image: "/images/moodboard/reels/ig-hike.jpg",
  },
  ttClimb: {
    title: "How she moves on the wall",
    place: "TikTok",
    kind: "Reel",
    url: "https://www.tiktok.com/@connectiveclimbing/video/7332956460734762283",
    image: "/images/moodboard/reels/tt-climb.jpg",
  },
  ttRain: {
    title: "What she wears in city rain",
    place: "TikTok",
    kind: "Reel",
    url: "https://www.tiktok.com/@melissawoodhealth/video/7613910587487161631",
    image: "/images/moodboard/reels/tt-rain.jpg",
  },
  ytShells: {
    title: "Shells for a wet day",
    place: "YouTube Shorts",
    kind: "Short",
    url: "https://www.youtube.com/shorts/z34oCdeUSfI",
    image: "/images/moodboard/reels/shells.jpg",
  },
  ytRain: {
    title: "A jacket for rain around town",
    place: "YouTube Shorts",
    kind: "Short",
    url: "https://www.youtube.com/shorts/lmNBj9y99ec",
    image: "/images/moodboard/reels/rain-jacket.jpg",
  },
  ytFleeceCity: {
    title: "Fleece from the street to the hill",
    place: "YouTube Shorts",
    kind: "Short",
    url: "https://www.youtube.com/shorts/lgnG3a3GQXI",
    image: "/images/moodboard/reels/fleece-city.jpg",
  },
  ytFleeceLayer: {
    title: "Town fleece, rock fleece",
    place: "YouTube Shorts",
    kind: "Short",
    url: "https://www.youtube.com/shorts/uSj_f1v_xIU",
    image: "/images/moodboard/reels/fleece-layer.jpg",
  },
  ytGlacier: {
    title: "A light fleece in the weather",
    place: "YouTube Shorts",
    kind: "Short",
    url: "https://www.youtube.com/shorts/BUSUMoJxEwg",
    image: "/images/moodboard/reels/fleece-glacier.jpg",
  },
  ytPackDaily: {
    title: "A pack for an ordinary day",
    place: "YouTube Shorts",
    kind: "Short",
    url: "https://www.youtube.com/shorts/PJv_c2lTqDU",
    image: "/images/moodboard/reels/pack-daily.jpg",
  },
  ytPackClimb: {
    title: "Packing for a day on rock",
    place: "YouTube Shorts",
    kind: "Short",
    url: "https://www.youtube.com/shorts/XAz-FYtdX9s",
    image: "/images/moodboard/reels/pack-climb.jpg",
  },
} satisfies Record<string, PersonaReference>;

type ProductRead = {
  name: string;
  brand?: string;
  price?: string;
  description?: string;
  url?: string;
};

const GONGGAR: SheetPersona[] = [
  {
    id: "mira-gonggar",
    name: "Mira Kovacs",
    age: 25,
    city: "Sofia",
    role: "Weekend climber",
    line: "Her jackets are for the office. The weekend is when she needs one she can climb in.",
    pain: "Every jacket she owns is for the office. When the weekend comes, she has nothing to wear climbing.",
    solves: "A sports jacket she can wear after work, and again on the weekend when she goes climbing.",
    habits: [
      "Buys when a trip is already on the calendar, not at the start of the season.",
      "Compares two shops, then keeps the jacket for years.",
      "Reads whether it actually stays dry before she reads the colour.",
    ],
    traits: ["Practical", "Packs small", "Distrusts a waterproof claim she hasn’t worn"],
    reasons: ["The outdoor market already photographs her."],
    tags: ["Climbing", "Already targeted"],
    watches: "Instagram, TikTok, and YouTube Shorts. A gym session, then a day on rock.",
    references: [REF.igClimb, REF.ttClimb, REF.ytPackClimb],
  },
  {
    id: "lena-gonggar",
    name: "Lena Berg",
    age: 27,
    city: "Innsbruck",
    role: "Mountain guide",
    line: "Wears the same jacket from the walk in to a long cold wait.",
    pain: "The waterproof jackets made for her are built for long mountain trips, cost just as much, and then she wears them for work.",
    solves: "One waterproof jacket that lasts a hard season and doesn’t leave her sweating while she works.",
    habits: [
      "Buys at the start of the guiding season.",
      "Reads the fabric before the colour.",
      "Replaces a jacket only when the membrane fails.",
    ],
    traits: ["Hard on gear", "Loyal to what survives a season", "Ignores lookbooks"],
    reasons: ["Guides are the face of this category already."],
    tags: ["Guiding", "Already targeted"],
    watches: "Instagram, TikTok, and YouTube Shorts. A working day outside, not a campaign.",
    references: [REF.igHike, REF.ttClimb, REF.ytGlacier],
  },
  {
    id: "ayo-gonggar",
    name: "Ayo Adeyemi",
    age: 24,
    city: "London",
    role: "Commuter who climbs on Saturdays",
    line: "One jacket for a rainy ride to work and a rainy climb the next morning.",
    pain: "She owns a coat for the office and nothing that stays dry on the bike and while climbing the same weekend.",
    solves: "One waterproof jacket for the ride to work and Saturday climbing, cheaper than the big mountain brands.",
    habits: [
      "Shops on her phone after work, on Zalando and the shops she already uses.",
      "Filters by price and delivery to the UK. She will not visit a specialist outdoor shop.",
      "Reads reviews before she trusts a brand she has never seen in a shop.",
    ],
    traits: ["One-jacket wardrobe", "City first, sport on the weekend", "Skeptical of brands that only live on their own site"],
    reasons: [
      "This shell is listed in dollars on the brand shop and it is not on European retailers. Alpine ads still speak to the full-time mountain person. She never meets it.",
    ],
    tags: ["Neglected", "City", "Weekend rock"],
    neglected: true,
    watches: "Instagram, TikTok, and YouTube Shorts. A wet ride, then a Saturday outside.",
    references: [REF.igClimb, REF.ttRain, REF.ytShells],
  },
];

const VINTAGE: SheetPersona[] = [
  {
    id: "mira-vintage",
    name: "Mira Kovacs",
    age: 25,
    city: "Sofia",
    role: "Buys clothes by colour",
    line: "Wants a fleece that looks like the rest of her clothes, not like kit.",
    pain: "Sports fleece feels wrong with her jeans, and a cheap one looks worn out after a month.",
    solves: "A fleece with a real colour and a cut she can wear out and on a cold walk.",
    habits: [
      "Buys in season on Zalando.",
      "Chooses by colour, then returns if the fit is off.",
      "Pays full price for a brand she already knows.",
    ],
    traits: ["Colour-led", "Cares how it looks in a photo", "Owns few outdoor pieces"],
    reasons: ["Zalando and La Redoute already sell her this fleece as a fashion colour."],
    tags: ["Fashion", "Already targeted"],
    watches: "Instagram, TikTok, and YouTube Shorts. Colour and outfits, not a kit review.",
    references: [REF.igFleece, REF.ttRain, REF.ytFleeceLayer],
  },
  {
    id: "ayo-vintage",
    name: "Ayo Adeyemi",
    age: 24,
    city: "London",
    role: "City rider",
    line: "Wears the same layer from a wet ride to work to a Saturday outside.",
    pain: "A fashion fleece looks right and then lets the wind through once she is moving.",
    solves: "One layer that is presentable on the train and warm enough once she is outside.",
    habits: [
      "Replaces a layer when the old one fails, not when a colour drops.",
      "Checks the price against the last jacket she kept.",
      "Keeps one fleece and wears it until it pills through.",
    ],
    traits: ["One-layer wardrobe", "Hates extra pieces", "Will pay if it replaces two things"],
    reasons: ["She is adjacent to the fashion buyer, and the listings still reach her."],
    tags: ["City", "Already nearby"],
    watches: "Instagram, TikTok, and YouTube Shorts. One layer that still looks right off the bike.",
    references: [REF.igHike, REF.ttRain, REF.ytRain],
  },
  {
    id: "lena-vintage",
    name: "Lena Berg",
    age: 27,
    city: "Innsbruck",
    role: "Wears it as a warm layer",
    line: "Needs something warm under her coat, from a cold street to a short day outside.",
    pain: "Warm layers from outdoor shops look like sports gear and cost the same as this fleece, so she never looks on a fashion site.",
    solves: "Warmth without the bulk, in a jacket that doesn’t look like sports gear.",
    habits: [
      "Buys once a season, after she has spent on boots and a shell.",
      "Checks whether it fits under the shell she already owns.",
      "Ignores colour names. Keeps it until it fails.",
    ],
    traits: ["Function first", "Quiet clothes", "Skips the fashion aisle on purpose"],
    reasons: [
      "Hoktown is merchandised as a fashion colour on Zalando and La Redoute. Nobody is talking to the woman who would wear it as a midlayer.",
    ],
    tags: ["Neglected", "Midlayer", "Under a shell"],
    neglected: true,
    watches: "Instagram, TikTok, and YouTube Shorts. How a fleece sits under a shell.",
    references: [REF.igHike, REF.ytFleeceCity, REF.ytGlacier],
  },
];

const GREGORY: SheetPersona[] = [
  {
    id: "mira-gregory",
    name: "Mira Kovacs",
    age: 25,
    city: "Sofia",
    role: "Day hiker",
    line: "Wants a small bag for one day of climbing, not a bag for a long trip.",
    pain: "The bags in front of her are huge and packed for a trip of several days she is not taking.",
    solves: "A small backpack, about €70, made for one day outside.",
    habits: [
      "Buys from outdoor shops she already trusts, including Bergfreunde.",
      "Compares two prices, then keeps the pack for years.",
      "Judges a pack by whether it disappears on her back.",
    ],
    traits: ["Day trips, not expeditions", "Price-aware", "Loyal once it fits"],
    reasons: ["Trekking shops already file this pack where she looks."],
    tags: ["Hiking", "Already targeted"],
    watches: "Instagram, TikTok, and YouTube Shorts. A day outside, not a hut tour.",
    references: [REF.igClimb, REF.ttClimb, REF.ytPackDaily],
  },
  {
    id: "lena-gregory",
    name: "Lena Berg",
    age: 27,
    city: "Innsbruck",
    role: "Guide on short days",
    line: "Carries what she needs for one day, and leaves the big trip bag behind.",
    pain: "Her work bag is too big for a short walk in, and a fashion backpack falls apart once she is climbing.",
    solves: "A tough small backpack for the days that are not a full trip.",
    habits: [
      "Buys at the start of the season from an outdoor shop.",
      "Tests the straps in the store or reads the fit notes.",
      "Replaces a pack only when a buckle or the back panel goes.",
    ],
    traits: ["Hard on gear", "Hates extra volume", "Already in the outdoor aisle"],
    reasons: ["8a and Bergfreunde already speak to her."],
    tags: ["Guiding", "Already targeted"],
    watches: "Instagram, TikTok, and YouTube Shorts. Short days, not an expedition pack.",
    references: [REF.igHike, REF.ytPackClimb, REF.ytGlacier],
  },
  {
    id: "ayo-gregory",
    name: "Ayo Adeyemi",
    age: 24,
    city: "London",
    role: "Commuter and trail cyclist",
    line: "One bag for a rainy ride to work and a Saturday outside.",
    pain: "Her city bag soaks through on the bike, and every hiking bag she sees looks like she is leaving for a week.",
    solves: "A small backpack, about €70, for the city and a day outside, that doesn’t look like a big hiking bag.",
    habits: [
      "Searches “backpack”, not “trekking”.",
      "Buys when a strap fails, and wants it delivered.",
      "Keeps one bag for work and the weekend. She will not own two.",
    ],
    traits: ["Hates extra straps", "Needs it to look normal on a train", "Stops looking once the price climbs past everyday money"],
    reasons: [
      "The shops that rank for this pack file it under trekking. She never opens that aisle, so a 22 litre daypack built for a trail never reaches her.",
    ],
    tags: ["Neglected", "Commute", "One bag"],
    neglected: true,
    watches: "Instagram, TikTok, and YouTube Shorts. Bags for an ordinary week, not a trekking aisle.",
    references: [REF.igHike, REF.ytPackDaily, REF.ytPackClimb],
  },
];

export type SeriesBrief = {
  name: string;
  problem: string;
  idea: string;
};

const BRIEFS: Record<string, SeriesBrief> = {
  "gonggar-sports": {
    name: "Saturday shell",
    problem:
      "Young women in European cities who work all week and get outside once. A real shell is still sold like an expedition, so they never meet one for a wet commute and a Saturday crag.",
    idea: "One hard shell, shown twice in the same weekend: the ride to work, then the crag.",
  },
  "american-vintage": {
    name: "Under the shell",
    problem:
      "People in cold cities who need one warm layer under a coat, and who never open a fleece sold as a fashion colour. Zalando and La Redoute file Hoktown with the lookbooks, so the group who would wear it as a real layer never enters that aisle.",
    idea: "The fleece as the layer under a shell, from a cold street to a short day outside.",
  },
  gregory: {
    name: "One bag",
    problem:
      "People who carry one bag for work and a day outside, and who search for a backpack. The shops that stock this 22 litre pack file it under trekking, so the everyday group walks past it.",
    idea: "The only bag: a wet ride to work, then a Saturday ridge.",
  },
};

export function seriesBriefFor(
  slug: string,
  lead?: { pain?: string; solves?: string } | null,
): SeriesBrief {
  const known = BRIEFS[slug];
  if (known) return known;
  return {
    name: "The open problem",
    problem: lead?.pain || "The listing describes the expert and leaves the everyday group out.",
    idea: lead?.solves || "A series for the buyers the product page never names.",
  };
}

const BY_SLUG: Record<string, SheetPersona[]> = {
  "gonggar-sports": GONGGAR,
  "american-vintage": VINTAGE,
  gregory: GREGORY,
};

const KNOWN_URLS: Array<[RegExp, SheetPersona[]]> = [
  [/gonggarsports\.com\/products\/cougarcase/i, GONGGAR],
  [/hoktown/i, VINTAGE],
  [/american-vintage/i, VINTAGE],
  [/aerolite/i, GREGORY],
];

export function audiencesForSlug(slug: string) {
  return BY_SLUG[slug] ?? null;
}

export function audiencesForProduct(raw: ProductRead): SheetPersona[] {
  const blob = `${raw.url ?? ""} ${raw.name} ${raw.brand ?? ""} ${raw.description ?? ""}`;
  const seed = blob.trim() || raw.name || "product";
  const known = KNOWN_URLS.find(([test]) => test.test(blob));
  // Known catalogue URLs keep the fixed cast. Every new product analysis
  // gets a fresh name and photo for each persona.
  if (known) return mintPersonaCast(known[1], seed);
  return mintPersonaCast(readMarket(raw), seed);
}

function readMarket(raw: ProductRead): SheetPersona[] {
  const source = `${raw.name}. ${raw.description ?? ""}`;
  const piece = raw.name || "this piece";
  const shell = /shell|waterproof|hard-shell|rain/i.test(source);
  const fleece = /fleece|knit|wool|sweater/i.test(source);
  const pack = /pack|backpack|rucksack|daypack/i.test(source);
  const price = raw.price ? ` Listed at ${raw.price}.` : "";

  if (shell) {
    return withPiece(GONGGAR, piece, price);
  }
  if (fleece) {
    return withPiece(VINTAGE, piece, price);
  }
  if (pack) {
    return withPiece(GREGORY, piece, price);
  }

  return [
    {
      id: "mira-market",
      name: "Mira Kovacs",
      age: 25,
      city: "Sofia",
      role: "The buyer the page already describes",
      line: firstSentence(source, `${piece} is written for someone who already wants it.`),
      pain: "She can find plenty of versions of this. The page is talking to her.",
      solves: `${piece} does the job the product page already promises.${price}`,
      habits: ["Buys when she already knows the category.", "Compares two listings.", "Keeps it if the first week proves the claim."],
      traits: ["Category-literate", "Already in the aisle", "Not the growth bet"],
      reasons: ["The product page is written in her language."],
      tags: ["Already targeted"],
      watches: "Instagram, TikTok, and YouTube Shorts. The category she already knows.",
      references: [REF.igFleece, REF.ttClimb, REF.ytPackClimb],
    },
    {
      id: "lena-market",
      name: "Lena Berg",
      age: 27,
      city: "Innsbruck",
      role: "The serious user",
      line: "Uses gear hard and ignores anything that is only a look.",
      pain: "Most versions of this are styled for a photo and then fail once she actually uses them.",
      solves: `${piece} has to survive real use, or she will not switch.`,
      habits: ["Buys once a season.", "Reads the material before the styling.", "Replaces only on failure."],
      traits: ["Hard on things", "Loyal after proof", "Cold to advertising"],
      reasons: ["Serious users are who this category already briefs for."],
      tags: ["Already targeted"],
      watches: "Instagram, TikTok, and YouTube Shorts. Use, not a campaign.",
      references: [REF.igHike, REF.ytFleeceLayer, REF.ytGlacier],
    },
    {
      id: "ayo-market",
      name: "Ayo Adeyemi",
      age: 24,
      city: "London",
      role: "Uses it in the city and on a day off",
      line: "Needs one thing that works on a weekday and a Saturday, and the page never says that.",
      pain: "Her everyday version fails as soon as the day gets wet or long, and the specialist version looks like a hobby she doesn’t have.",
      solves: `${piece} can be the one she actually carries, if someone tells her it belongs in a normal week.${price}`,
      habits: [
        "Searches the everyday word, not the specialist category.",
        "Buys on her phone, from a shop she already uses.",
        "Owns one of these, not a set.",
      ],
      traits: ["One-item wardrobe", "City first", "Leaves a page that only speaks to experts"],
      reasons: ["The listing describes the expert and never the person who would use this between work and a day outside."],
      tags: ["Neglected", "City", "One item"],
      neglected: true,
      watches: "Instagram, TikTok, and YouTube Shorts. A normal week, not a specialist aisle.",
      references: [REF.igHike, REF.ttRain, REF.ytPackDaily],
    },
  ];
}

function withPiece(people: SheetPersona[], piece: string, price: string): SheetPersona[] {
  return people.map((person) =>
    person.neglected
      ? {
          ...person,
          solves: `${person.solves} This one is ${piece}.${price}`.replace(/\s+/g, " ").trim(),
        }
      : person,
  );
}

function firstSentence(source: string, fallback: string) {
  const sentence = source
    .split(/(?<=\.)\s+/)
    .map((part) => part.trim())
    .find((part) => part.length > 24);
  return sentence && sentence.length < 160 ? sentence : fallback;
}
