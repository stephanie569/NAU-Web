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

/** Template cast for Explorers — names/photos are minted per project seed. */
const EXPLORERS: SheetPersona[] = [
  {
    id: "explorers-a",
    name: "Template A",
    age: 25,
    city: "City",
    role: "History Shorts binge-watcher",
    line: "Opens one sharp question on Shorts, then wants the longer cut that actually answers it.",
    pain: "History Shorts she likes stop at the famous five names. Ocean stories rarely get the same hook-and-payoff treatment.",
    solves: "A Short that asks one question (would you get in that ball?), then a series episode that names Beebe and what changed.",
    habits: [
      "Likes and saves History Shorts — that niche leads Shorts engagement in 2026 channel data.",
      "Uses Shorts as a funnel into longer videos when the hook is incomplete on purpose.",
      "Drops planned “cringe” hooks; stays for a genuine question asked in the first seconds.",
    ],
    traits: ["High engagement", "Short-to-long funnel", "Hook-sensitive"],
    reasons: [
      "In 2026 History Shorts show the strongest likes-per-view among tracked niches, and Shorts clearly feed longer history watch time.",
    ],
    tags: ["Education", "History Shorts", "Already watching"],
    geography: "European cities, English captions. Watches on commute and at night.",
    watches: "YouTube Shorts and TikTok history. One question, then the deeper cut.",
    references: [REF.igHike, REF.ytPackDaily, REF.ttRain],
  },
  {
    id: "explorers-b",
    name: "Template B",
    age: 27,
    city: "City",
    role: "Ocean-literacy educator",
    line: "Needs accurate ocean stories students will actually finish — not fear-only clips or museum copy.",
    pain: "Ocean content on TikTok often individualises the crisis or scares first. She needs wonder plus facts she can defend in class.",
    solves: "Episodes that teach ocean history through one explorer’s obsession — dialogue tone, not a deficit lecture.",
    habits: [
      "Pulls clips under a few minutes for discussion starters.",
      "Rejects fear-only framing; prefers hopeful, specific discovery stories.",
      "Checks whether the science holds before she assigns it.",
    ],
    traits: ["Accuracy first", "Teaching-led", "Allergic to myth and scare edits"],
    reasons: [
      "Young adults already learn ocean information from social more than from news; educators still lack classroom-ready explorer stories that travel on Shorts.",
    ],
    tags: ["Education", "Ocean literacy", "Already watching"],
    geography: "Coastal and school towns — English and local language captions.",
    watches: "YouTube and Instagram. Field science and ocean history without drama for drama’s sake.",
    references: [REF.igClimb, REF.ytPackClimb, REF.igHike],
  },
  {
    id: "explorers-c",
    name: "Template C",
    age: 24,
    city: "City",
    role: "Self-taught ocean-curious adult",
    line: "Learns the ocean from the feed — wants explorers who opened the deep, not only plastic-crisis explainers.",
    pain: "Her For You page gives her marine plastic and crisis clips. Origin stories of deep-sea science almost never show up next to them.",
    solves: "A series that sits beside eco-content but leads with discovery: Bathysphere, bioluminescence, who went first.",
    habits: [
      "Gets most ocean info from social and entertainment, not news (18–34 pattern).",
      "Stays for subjective joy of science more than a data dump.",
      "Leaves when the clip feels like homework or a closed museum list.",
    ],
    traits: ["Self-taught", "Social-first ocean literacy", "Bored by the usual canon"],
    reasons: [
      "2026 feed logic rewards objective fast science on TikTok and origin-story hooks — but the neglected gap is historical ocean explorers outside the poster names.",
    ],
    tags: ["Neglected", "Education", "Ocean", "Self-taught"],
    neglected: true,
    geography: "Big cities — phone-first, English. Commute and late-night scrolls.",
    watches: "TikTok, Instagram, YouTube Shorts. Strange true ocean stories, not a syllabus.",
    references: [REF.ttRain, REF.igHike, REF.ytPackDaily],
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
  explorers: {
    name: "Explorers You Should Know",
    problem:
      "In 2026, History Shorts earn the strongest engagement and young adults learn ocean facts from social first — but ocean history still loses the feed to crisis clips and the same five explorer names.",
    idea: "Editorial series, no product. One explorer per episode, Shorts-native hook, incomplete on purpose so the episode pays off. Start with Beebe in the Bathysphere.",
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
  explorers: EXPLORERS,
};

const KNOWN_URLS: Array<[RegExp, SheetPersona[]]> = [
  [/gonggarsports\.com\/products\/cougarcase/i, GONGGAR],
  [/hoktown/i, VINTAGE],
  [/american-vintage/i, VINTAGE],
  [/aerolite/i, GREGORY],
];

export function audiencesForSlug(slug: string) {
  const people = BY_SLUG[slug];
  if (!people) return null;
  // Every project board gets a fresh name + portrait set, seeded by slug.
  return mintPersonaCast(people, `project:${slug}`);
}

/** Life sections for the products already on the board. Uses the research we have, in her current city. */
export function audienceWeek(person: Pick<SheetPersona, "role" | "city" | "line" | "solves">) {
  const city = person.city || "the city";
  const known: Record<string, { work: string; friends: string; elseDoes: string; income: string }> = {
    "Weekend climber": {
      work: `An office job in ${city}. The jackets she owns are for that, and the weekend is when she needs one she can climb in.`,
      friends: "The people she climbs with. They go when a trip is already on the calendar.",
      elseDoes: "She climbs on the weekend, and she reads whether a jacket stays dry before she reads the colour.",
      income: "",
    },
    "Mountain guide": {
      work: `Guides out of ${city}. Summers on rock, and she wears the same jacket from the walk in to a long cold wait.`,
      friends: "Other guides, and the clients who book her again.",
      elseDoes: "She guides, and she mends a jacket until the membrane fails.",
      income: "",
    },
    "Commuter who climbs on Saturdays": {
      work: `Works in ${city}. Weekdays are the ride in. Saturday is the crag, when the forecast holds.`,
      friends: "The people she already rides with, and who send her things they would actually wear.",
      elseDoes: "Rides to work, then climbs on Saturday. She shops on her phone after work.",
      income: "",
    },
    "Buys clothes by colour": {
      work: `Lives and shops in ${city}. She buys clothes the way she buys the rest of her wardrobe.`,
      friends: "People who notice colour. They are who she dresses for, not a kit review.",
      elseDoes: "She wants a fleece that looks like the rest of her clothes, and she returns it if the fit is off.",
      income: "",
    },
    "City rider": {
      work: `Rides to work in ${city}. The same layer has to look right when she gets off the bike.`,
      friends: "The people she rides with. They are the ones who see the layer off the bike.",
      elseDoes: "One layer from a wet ride to work to a Saturday outside.",
      income: "",
    },
    "Wears it as a warm layer": {
      work: `Works in ${city}, and needs something warm under the coat she already owns.`,
      friends: "She is not dressing for a lookbook. The people around her see the coat, not the layer under it.",
      elseDoes: "From a cold street to a short day outside, worn under the shell she already has.",
      income: "",
    },
    "Day hiker": {
      work: `Gets out of ${city} for one day, not a trip of several days.`,
      friends: "The people she walks with for a day. The bag has to disappear on her back.",
      elseDoes: "A small bag for one day of climbing, then back.",
      income: "",
    },
    "Guide on short days": {
      work: `Guides short days out of ${city}. The big trip bag stays behind.`,
      friends: "Other guides. They notice when a buckle or the back panel goes.",
      elseDoes: "Carries what one day needs, and leaves the expedition pack at home.",
      income: "",
    },
    "Commuter and trail cyclist": {
      work: `One bag for work in ${city} and a Saturday outside.`,
      friends: "The people who see the bag on the train. It has to look normal there.",
      elseDoes: "A wet ride to work, then a day outside. She searches “backpack”, not “trekking”.",
      income: "",
    },
    "History Shorts binge-watcher": {
      work: `Watches from ${city}, on the commute and at night.`,
      friends: "People who send her a Short that stops just short of the answer.",
      elseDoes: "Opens one sharp question, then wants the longer cut that actually answers it.",
      income: "",
    },
    "Ocean-literacy educator": {
      work: `Teaches in ${city}. She needs a clip she can defend in class.`,
      friends: "Students, and the other teachers she would actually assign a clip to.",
      elseDoes: "Pulls clips under a few minutes, and checks whether the science holds.",
      income: "",
    },
    "Self-taught ocean-curious adult": {
      work: `Learns from the feed in ${city}, on the commute and late at night.`,
      friends: "Nobody is assigning this. She stays when the story feels like a discovery, and leaves when it feels like homework.",
      elseDoes: "She wants the people who opened the deep, not only the plastic-crisis clips.",
      income: "",
    },
  };
  const week = known[person.role];
  if (!week) {
    return { work: "", friends: "", elseDoes: person.line || "", income: "", dreams: person.solves || "" };
  }
  return { ...week, dreams: person.solves || "" };
}

export function audiencesForProduct(raw: ProductRead): SheetPersona[] {
  const blob = `${raw.url ?? ""} ${raw.name} ${raw.brand ?? ""} ${raw.description ?? ""}`;
  const seed = blob.trim() || raw.name || "product";
  const known = KNOWN_URLS.find(([test]) => test.test(blob));
  // Catalogue matches and new analyses both mint a unique cast for this product.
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
