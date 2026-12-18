import { unstable_cache } from "next/cache";

export type DropStory = {
  title: string;
  href: string;
  image: string;
  source: string;
  market: string;
  region: Region;
  signal: string;
  pitch: string;
  when: string;
  published: number;
  /** Brand name shown on the tile when a card has no photo. */
  tile?: string;
};

type Region = "Europe" | "South Africa";

type Feed = {
  url: string;
  source: string;
  market: string;
  /** Home region of the feed's companies. Without one, the headline must name a place in Europe or South Africa. */
  region?: Region;
  /** "signal": keep only launches, openings, funding and so on. "owner": the publisher itself is the lead. */
  mode: "signal" | "owner";
  /** General feeds must mention women or an adventure setting to count. */
  needsFit?: boolean;
  /** Trade feeds cover only their market, so any headline counts. Other feeds must name a stay, product or tech. */
  trade?: boolean;
};

/** Publisher feeds for the markets in docs/target-market.md, limited to Europe and South Africa. */
const FEEDS: Feed[] = [
  // South Africa
  { url: "https://www.getaway.co.za/feed/", source: "Getaway", market: "BnBs & resorts", mode: "signal" },
  { url: "https://www.travelnews.co.za/feed/", source: "Travel News", market: "BnBs & resorts", mode: "signal" },
  { url: "https://www.tourismupdate.co.za/rss.xml", source: "Tourism Update", market: "BnBs & resorts", mode: "signal" },
  { url: "https://www.thesouthafrican.com/travel/feed/", source: "The South African", market: "BnBs & resorts", region: "South Africa", mode: "signal" },
  { url: "https://www.leisurewheels.co.za/feed/", source: "Leisure Wheels", market: "Gear", region: "South Africa", mode: "signal" },
  { url: "https://disrupt-africa.com/feed/", source: "Disrupt Africa", market: "Travel tech", mode: "signal" },
  { url: "https://www.zigzag.co.za/feed/", source: "Zigzag", market: "Gear", region: "South Africa", mode: "signal" },
  // Europe
  { url: "https://www.hoteldesigns.net/feed/", source: "Hotel Designs", market: "BnBs & resorts", mode: "signal", trade: true },
  { url: "https://www.boutiquehotelnews.com/rss", source: "Boutique Hotel News", market: "BnBs & resorts", mode: "signal", trade: true },
  { url: "https://www.cntraveller.com/feed/rss", source: "Condé Nast Traveller", market: "BnBs & resorts", mode: "signal" },
  { url: "https://www.wallpaper.com/feeds/travel", source: "Wallpaper*", market: "BnBs & resorts", mode: "signal" },
  { url: "https://www.hospitalitynet.org/news/europe.xml", source: "Hospitality Net", market: "BnBs & resorts", region: "Europe", mode: "signal", trade: true },
  { url: "https://www.globetrender.com/feed/", source: "Globetrender", market: "BnBs & resorts", mode: "signal" },
  { url: "https://www.travolution.com/rss", source: "Travolution", market: "Travel tech", region: "Europe", mode: "signal", trade: true },
  { url: "https://www.eu-startups.com/feed/", source: "EU-Startups", market: "Travel tech", region: "Europe", mode: "signal", needsFit: true, trade: true },
  { url: "https://sifted.eu/feed", source: "Sifted", market: "Travel tech", region: "Europe", mode: "signal", needsFit: true, trade: true },
  { url: "https://www.womensrunning.co.uk/feed/", source: "Women's Running UK", market: "Clothes", region: "Europe", mode: "signal", trade: true },
  { url: "https://www.outdoorsmagic.com/feed/", source: "Outdoors Magic", market: "Gear", region: "Europe", mode: "signal", trade: true },
  { url: "https://www.grough.co.uk/rss", source: "grough", market: "Gear", region: "Europe", mode: "signal" },
  { url: "https://www.carvemag.com/feed/", source: "Carve", market: "Gear", region: "Europe", mode: "signal" },
  { url: "https://www.outdoorswimmer.com/feed", source: "Outdoor Swimmer", market: "Gear", region: "Europe", mode: "signal" },
  // Global, kept only when the headline names a place or brand in Europe or South Africa
  { url: "https://skift.com/feed/", source: "Skift", market: "Travel tech", mode: "signal", trade: true },
  { url: "https://www.traveldailynews.com/feed/", source: "Travel Daily News", market: "Travel tech", mode: "signal", trade: true },
  { url: "https://hypebeast.com/fashion/feed", source: "Hypebeast", market: "Clothes", mode: "signal" },
  // Fashion, beauty and ecommerce trade
  { url: "https://fashionunited.uk/rss-news", source: "FashionUnited", market: "Clothes", mode: "signal", trade: true },
  { url: "https://www.theindustry.fashion/feed/", source: "TheIndustry.fashion", market: "Clothes", region: "Europe", mode: "signal", trade: true },
  { url: "https://www.drapersonline.com/rss", source: "Drapers", market: "Clothes", region: "Europe", mode: "signal", trade: true },
  { url: "https://www.cosmeticsbusiness.com/rss", source: "Cosmetics Business", market: "Skin care", mode: "signal", trade: true },
  { url: "https://www.retaildetail.eu/feed/", source: "RetailDetail", market: "Online retailers", region: "Europe", mode: "signal" },
  { url: "https://www.ecommercenews.eu/feed/", source: "Ecommerce News", market: "Online retailers", region: "Europe", mode: "signal" },
  { url: "https://gearjunkie.com/feed", source: "GearJunkie", market: "Gear", mode: "signal" },
  { url: "https://www.climbing.com/feed/", source: "Climbing", market: "Gear", mode: "signal" },
  { url: "https://www.deeperblue.com/feed/", source: "DeeperBlue", market: "Gear", mode: "signal" },
];

/** European outdoor, clothing and luggage brands, so global gear and fashion feeds can count them. */
const EUROPEAN_BRANDS =
  /\b(fj[aä]llr[aä]ven|hagl[oö]fs|norr[oø]na|bergans|helly hansen|houdini|kl[aä]ttermusen|peak performance|mammut|salewa|ortovox|deuter|vaude|jack wolfskin|rab|montane|berghaus|finisterre|alpkit|p[aá]ramo|picture organic|millet|salomon|dynafit|la sportiva|scarpa|lowa|hanwag|meindl|petzl|thule|rimowa|globe-trotter|tropicfeel|db journey|sweet protection|vivobarefoot|ecoalf|ternua|vollebak|satisfy|american vintage|sea ranch|samsøe|ganni|arket|tenson|didriksons|sail racing|musto|henri lloyd|sweaty betty|gymshark|adanola|h&m|zara|inditex|mango|& other stories|primark|marks (&|and) spencer|m&s|john lewis|selfridges|harrods|zalando|asos|about you|vinted|boohoo|farfetch|mytheresa|net-a-porter|ynap|decathlon|sports direct|jd sports|bergfreunde|bergzeit|cotswold outdoor|snow\+rock|ellis brigham|douglas|sephora|space nk|lookfantastic|cult beauty|notino|flaconi|holland (&|and) barrett|l['’]or[eé]al|lanc[oô]me|la roche-posay|vichy|garnier|kiehl['’]s|beiersdorf|nivea|eucerin|clarins|caudalie|nuxe|sisley|weleda|rituals|typology|bioderma|av[eè]ne|pierre fabre|charlotte tilbury|elemis|medik8|the inkey list|revolution beauty|no7|ultrasun|piz buin|ladival|altruist|byoma|glow hub|sol de janeiro)\b/i;

const SOUTH_AFRICA =
  /\b(superbalist|takealot|tfg|foschini|truworths|edgars|woolworths|mr ?price|pick n pay|dis-chem|sorbet|africology|lamelle|bioderm|nimue|sportscene|totalsports|sportsmans warehouse|singita|andbeyond|&beyond|londolozi|sabi sabi|lion sands|tswalu|kwandwe|shamwari|grootbos|bushmans kloof|tintswalo|the royal portfolio|the silo|babylonstoren|delaire graff|ellerman house|mantis|southern sun|tsogo sun|sun international|city lodge|protea hotels?|rovos rail|blue train|travelstart|lekkeslaap|safarinow|rhino africa|airlink|flysafair|cape union mart|k-way|first ascent|capestorm|south africa|south african|sa's|cape town|johannesburg|joburg|jozi|durban|pretoria|western cape|eastern cape|northern cape|kwazulu|kzn|garden route|kruger|drakensberg|stellenbosch|franschhoek|karoo|wild coast|hermanus|knysna|plettenberg|plett|cederberg|table mountain|mpumalanga|limpopo|sabi sands?|winelands|jeffreys bay|j-bay|muizenberg|kalahari|addo)\b/i;
const EUROPE =
  /\b(europe|european|eu|uk|britain|british|england|scotland|scottish|wales|welsh|ireland|irish|london|edinburgh|france|french|paris|spain|spanish|portugal|portuguese|lisbon|porto|italy|italian|rome|milan|venice|dolomites|sardinia|sicily|puglia|tuscany|amalfi|como|greece|greek|athens|crete|santorini|mykonos|croatia|croatian|montenegro|slovenia|austria|austrian|tyrol|switzerland|swiss alps|zermatt|st moritz|germany|german|berlin|munich|bavaria|netherlands|dutch|amsterdam|belgium|belgian|denmark|danish|copenhagen|norway|norwegian|oslo|sweden|swedish|stockholm|finland|finnish|lapland|iceland|icelandic|faroe|estonia|latvia|lithuania|poland|polish|czech|prague|hungary|budapest|romania|bulgaria|albania|malta|cyprus|corsica|mallorca|majorca|ibiza|menorca|canary islands|canaries|tenerife|lanzarote|azores|madeira|alps|pyrenees|mediterranean|riviera|provence|cornwall|devon|lake district|cotswolds|highlands|hebrides|scandinavia|scandinavian|nordic|balkans?|baltic|chamonix|courchevel|verbier|andorra|monaco)\b/i;

function regionOf(title: string, feed: Feed): Region | null {
  if (SOUTH_AFRICA.test(title)) return "South Africa";
  if (EUROPE.test(title) || EUROPEAN_BRANDS.test(title)) return "Europe";
  return feed.region ?? null;
}

/** The only markets the strip shows. */
const PITCH: Record<string, string> = {
  Clothes: "New collection: pitch try-on and worn-outside reels, not studio shots.",
  "Skin care": "New launch: pitch a routine reel shot on a real travel or outdoor day.",
  "Online retailers": "Fresh push: pitch a haul or edit reel that sends viewers to their shop.",
  Gear: "New gear: pitch a series that shows it on a real day out.",
  "BnBs & resorts": "Opening season: pitch a stay series guests can picture before booking.",
  "Travel tech": "Fresh launch or round: pitch app-in-use reels from a real trip.",
};

/** Headline words that move a story into a sharper market than its feed's default. Null drops it. */
const MARKETS: Array<[RegExp, string | null]> = [
  [/\b(new book|memoir|novel|author|charity|nonprofit|non-profit|foundation|magazine|podcast|documentary|cruise|race|marathon|festival|film|catwalk|fashion week)\b/i, null],
  [/\b(skin ?care|spf|sunscreen|sun ?care|serums?|moisturi[sz]ers?|cleansers?|beauty|cosmetics?|derm\w*|lip balm|body care|haircare)\b/i, "Skin care"],
  [/\b(luggage|suitcases?|carry-on|duffels?|travel bags?|backpacks?|daypacks?|tents?|stoves?|sleeping bags?|headlamps?|sunglasses|goggles|wetsuits?|surfboards?|skis|snowboards?|bikes?|helmets?|harness(es)?|rooftop)\b/i, "Gear"],
  [/\b(e-?commerce|online (store|shop|retailer)|webshop|marketplace|resale|resell\w*|zalando|asos|about you|vinted|superbalist|takealot|lookfantastic|notino|douglas|sephora)\b/i, "Online retailers"],
  [/\b(hotels?|resorts?|lodges?|chalets?|b&bs?|bed and breakfast|guesthouses?|glamping|inn|villas?|cabins?|suites?|retreats?|camps?|apartments|hospitality)\b/i, "BnBs & resorts"],
  [/\b(jackets?|shells?|fleeces?|apparel|clothing|capsule|outerwear|swimwear|activewear|athleisure|sportswear|womenswear|footwear|shoes|boots|trainers|sneakers|leggings|knitwear|merino|base ?layers?|collection|denim|lingerie)\b/i, "Clothes"],
  [/\b(app|platform|startup|booking|software|esim|integration|api)\b/i, "Travel tech"],
];

const SIGNALS: Array<[RegExp, string]> = [
  [/\b(creators?|ambassadors?|influencers?|ugc|affiliate|tiktok|instagram|youtube)\b/i, "Creator"],
  [/\bpre-orders?\b/i, "Launch"],
  [/\b(enters|arrives in|first (store|uk|european)|new (store|flagship)|flagship|pop-up|rolls out)\b/i, "Expansion"],
  [/\b(raises|funding|seed round|series [abc]|acquires?)\b/i, "Funding"],
  [/\b(opens?|opening|now open|reopens?)\b(?! water)/i, "Opening"],
  [/\b(new book|memoir)\b/i, "New book"],
  [/\b(campaign|appeal|initiative|petition|pledge)\b/i, "Campaign"],
  [/\b(partners?|partnership|teams up|collab(oration)?|x [A-Z])\b/i, "Collab"],
  [/\b(new (series|podcast|show|issue))\b/i, "New title"],
  [/\b(expands?|upgrades?|revamp(ed)?|new (hotel|resort|lodge|route|trip|tour|line|range|app|platform))\b/i, "Expansion"],
  [/\b(named (the )?world['’]s|named best|award(ed|s)?)\b/i, "Award"],
  [/\b(launch(es|ed)?|unveils?|debuts?|introduces?|announces?|releases?|collection|first look|coming soon|pre-orders?|rebrand)\b/i, "Launch"],
];

const WOMEN = /\b(women|woman|women['’]s|womenswear|female|she|her|girls|ladies)\b/i;
const PLACE =
  /\b(ocean|sea|marine|coast|coastal|island|beach|surf|dive|diving|freediv\w*|reef|coral|whale|shark|mountain|mountains|alpine|alps|peak|ski|cave|caves|caving|lake|lakes|river|fjord|glacier|arctic|antarctic|polar|resort|lodge|chalet|cabin|b&b|glamping|boutique|retreat|expedition|adventure|hiking|trek|trail|outdoor|travel|wild|wilderness|national park|safari)\b/i;
const BAD =
  /\b(killed|kills|dies|died|death|dead|body|attack|crash|lawsuit|layoffs?|bankrupt|closes|closure|police|court|war|shooting|arrested|stocks?|shares|earnings|crocodile|missing|rescue|injur\w+|deals?|sale|discount|new route|opening day|pipe masters|championships?|contest|wins|storm|snow(fall)?|forecast|cocktail bar|restaurant|harassment|assault|abuse|flights?|airlines?|airways|arrivals|tsa|roads?|schedule|wildcard|how to|weekly|faqs?|sales|tariffs?|ceo|appoints?|chief|director|results|profits?|revenues?|administration|job cuts|redundanc\w*|strike|counterfeit|stake|board|roblox|returns)\b/i;

const PER_MARKET = 4;
/** Markets that get every round; the rest get one card per region. */
const FOCUS = new Set(["Clothes", "Skin care", "Online retailers"]);
const LIMIT = 24;
const MAX_AGE = 45 * 24 * 60 * 60 * 1000;
const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

function tag(block: string, name: string) {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  if (!match) return "";
  return match[1].replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
}

function urlAttr(block: string, name: string) {
  const match = block.match(new RegExp(`<${name}\\b[^>]*\\burl="([^"]+)"`, "i"));
  return match ? match[1] : "";
}

function decode(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)));
}

function whenLabel(date: number) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function firstImg(html: string) {
  const match = decode(html).match(/<img[^>]+src="([^"]+)"/i);
  return match ? match[1] : "";
}

function feedImage(block: string) {
  const url = decode(
    urlAttr(block, "media:content") ||
      urlAttr(block, "media:thumbnail") ||
      urlAttr(block, "enclosure") ||
      firstImg(tag(block, "description")) ||
      firstImg(tag(block, "content:encoded")),
  );
  return url.startsWith("https://") && !/\.(gif|svg)(\?|$)/i.test(url) ? url : "";
}

function score(title: string) {
  return (WOMEN.test(title) ? 3 : 0) + (PLACE.test(title) ? 2 : 0);
}

function storiesFrom(xml: string, feed: Feed): DropStory[] {
  const oldest = Date.now() - MAX_AGE;
  return xml
    .split(/<item[\s>]/)
    .slice(1)
    .map((block) => {
      const title = decode(decode(tag(block, "title"))).replace(/<[^>]+>/g, "").trim();
      const published = new Date(tag(block, "pubDate")).getTime() || 0;
      const matched = MARKETS.find(([test]) => test.test(title));
      const market = feed.mode === "owner" ? feed.market : matched ? matched[1] : feed.trade ? feed.market : null;
      const signal = SIGNALS.find(([test]) => test.test(title))?.[1] ?? (feed.mode === "owner" ? "Update" : "");
      return {
        title,
        href: decode(tag(block, "link")).trim(),
        image: feedImage(block),
        source: feed.source,
        market: market ?? "",
        region: regionOf(title, feed),
        signal,
        pitch: (market && PITCH[market]) ?? "",
        when: whenLabel(published),
        published,
      };
    })
    .filter((story): story is DropStory => {
      if (!story.region || !(story.market in PITCH)) return false;
      if (story.title.length < 20 || !story.href.startsWith("https://") || !story.signal) return false;
      if (story.published && story.published < oldest) return false;
      if (BAD.test(story.title)) return false;
      if (feed.needsFit && score(story.title) === 0) return false;
      return true;
    });
}

async function readFeed(feed: Feed) {
  try {
    const response = await fetch(feed.url, {
      headers: { "user-agent": BROWSER_UA },
      next: { revalidate: 60 * 60 * 12 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return [];
    return storiesFrom(await response.text(), feed);
  } catch {
    return [];
  }
}

function metaImage(html: string, base: string) {
  const patterns = [
    /<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["']/i,
  ];
  for (const pattern of patterns) {
    const found = html.match(pattern)?.[1];
    if (!found) continue;
    try {
      const url = new URL(decode(found), base);
      if (url.protocol === "http:") url.protocol = "https:";
      if (!/\.(gif|svg)(\?|$)/i.test(url.pathname) && !/logo/i.test(url.pathname)) return url.toString();
    } catch {}
  }
  return "";
}

/** Some publishers block browsers from servers but still answer link-preview crawlers. */
const PAGE_AGENTS = [BROWSER_UA, "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)"];

/** For feeds that ship without pictures, read the article's own share image. */
const pageImage = unstable_cache(
  async (url: string) => {
    for (const agent of PAGE_AGENTS) {
      try {
        const response = await fetch(url, {
          headers: { "user-agent": agent },
          cache: "no-store",
          signal: AbortSignal.timeout(6000),
        });
        if (!response.ok) continue;
        const image = metaImage((await response.text()).slice(0, 200_000), url);
        if (image) return image;
      } catch {}
    }
    return "";
  },
  ["nau-lead-page-image"],
  { revalidate: 60 * 60 * 24 * 7 },
);

type Target = { brand: string; href: string; market: string; region: Region; format: string; idea: string };

/** Big brands and online resellers worth pitching any week, each with one concrete reel idea. */
const TARGETS: Target[] = [
  { brand: "Zalando", href: "https://www.zalando.co.uk", market: "Online retailers", region: "Europe", format: "Try-on haul", idea: "Outdoor-to-city outfit haul from their sport and outdoor edit." },
  { brand: "ASOS", href: "https://www.asos.com", market: "Online retailers", region: "Europe", format: "Packing reel", idea: "Five holiday looks from one carry-on, packed on camera." },
  { brand: "Bergfreunde", href: "https://www.bergfreunde.eu", market: "Online retailers", region: "Europe", format: "Kit list", idea: "Full kit list for a winter hut-to-hut weekend, ordered in one cart." },
  { brand: "Decathlon", href: "https://www.decathlon.co.uk", market: "Online retailers", region: "Europe", format: "Budget challenge", idea: "A first adventure kit for one budget, tested on a real day out." },
  { brand: "Lookfantastic", href: "https://www.lookfantastic.com", market: "Online retailers", region: "Europe", format: "Routine reel", idea: "Travel-size skin care for a cold, windy trail day." },
  { brand: "Notino", href: "https://www.notino.co.uk", market: "Online retailers", region: "Europe", format: "Packing reel", idea: "The carry-on liquids bag: what actually survives a week away." },
  { brand: "Sweaty Betty", href: "https://www.sweatybetty.com", market: "Clothes", region: "Europe", format: "Try-on", idea: "Run-to-brunch layers worn on a real coastal run." },
  { brand: "Fjällräven", href: "https://www.fjallraven.com", market: "Clothes", region: "Europe", format: "Field test", idea: "One jacket, three kinds of weather, one weekend in the hills." },
  { brand: "Rab", href: "https://rab.equipment", market: "Clothes", region: "Europe", format: "Field test", idea: "Women's insulation, layered up on a winter summit day." },
  { brand: "Finisterre", href: "https://finisterre.com", market: "Clothes", region: "Europe", format: "Story reel", idea: "A cold-water swim and the layers that warm you up after." },
  { brand: "Helly Hansen", href: "https://www.hellyhansen.com", market: "Clothes", region: "Europe", format: "Field test", idea: "One shell through rain, wind and sea spray." },
  { brand: "La Roche-Posay", href: "https://www.laroche-posay.co.uk", market: "Skin care", region: "Europe", format: "Routine reel", idea: "High-SPF routine for altitude and snow glare." },
  { brand: "Ultrasun", href: "https://www.ultrasun.com", market: "Skin care", region: "Europe", format: "Day test", idea: "One morning application, tested through a full beach-and-hike day." },
  { brand: "Weleda", href: "https://www.weleda.co.uk", market: "Skin care", region: "Europe", format: "Routine reel", idea: "Skin Food on windburn after a cold-water dip." },
  { brand: "Medik8", href: "https://www.medik8.com", market: "Skin care", region: "Europe", format: "Routine reel", idea: "The morning routine before a long travel day." },
  { brand: "Caudalie", href: "https://uk.caudalie.com", market: "Skin care", region: "Europe", format: "Routine reel", idea: "Grape-water mist through a hot city-to-coast travel day." },
  { brand: "Superbalist", href: "https://superbalist.com", market: "Online retailers", region: "South Africa", format: "Try-on haul", idea: "A summer road-trip capsule, worn along the coast." },
  { brand: "Takealot", href: "https://www.takealot.com", market: "Online retailers", region: "South Africa", format: "Unboxing", idea: "Everything for a Garden Route weekend, ordered in one cart." },
  { brand: "Cape Union Mart", href: "https://www.capeunionmart.co.za", market: "Clothes", region: "South Africa", format: "Field test", idea: "K-Way layers on a Table Mountain sunrise hike." },
  { brand: "First Ascent", href: "https://www.firstascent.co.za", market: "Clothes", region: "South Africa", format: "Field test", idea: "Trail-run kit on a Cape summer morning." },
  { brand: "Woolworths", href: "https://www.woolworths.co.za", market: "Clothes", region: "South Africa", format: "Try-on", idea: "Holiday linen and swim edit, worn at the coast." },
  { brand: "Mr Price", href: "https://www.mrp.com", market: "Clothes", region: "South Africa", format: "Try-on haul", idea: "Budget beach-to-braai outfits for December." },
  { brand: "Clicks", href: "https://clicks.co.za", market: "Skin care", region: "South Africa", format: "Shelf picks", idea: "Sun-care picks for a December beach week." },
  { brand: "Dis-Chem", href: "https://www.dischem.co.za", market: "Skin care", region: "South Africa", format: "Day test", idea: "SPF and after-sun through a full Durban beach day." },
  { brand: "Lamelle", href: "https://www.lamelle.co.za", market: "Skin care", region: "South Africa", format: "Routine reel", idea: "A dermatologist-brand SPF routine for long outdoor days." },
];

const TARGET_SLOTS = 12;

/** All targets in a different order each day, alternating Europe and South Africa. */
function todaysTargets(): DropStory[] {
  const day = Math.floor(Date.now() / 86_400_000);
  const rotate = (list: Target[], by: number) => list.map((_, i) => list[(i + by) % list.length]);
  const europe = rotate(TARGETS.filter((target) => target.region === "Europe"), day * 3);
  const southAfrica = rotate(TARGETS.filter((target) => target.region === "South Africa"), day * 2);
  const picks: Target[] = [];
  for (let i = 0; i < TARGETS.length; i++) {
    if (europe[i]) picks.push(europe[i]);
    if (southAfrica[i]) picks.push(southAfrica[i]);
  }
  return picks.map((target) => ({
    title: `${target.brand}: ${target.format.toLowerCase()} pitch`,
    href: target.href,
    image: "",
    source: new URL(target.href).hostname.replace(/^www\./, ""),
    market: target.market,
    region: target.region,
    signal: target.format,
    pitch: target.idea,
    when: "",
    published: 0,
    tile: target.brand,
  }));
}

export async function latestDropStories(): Promise<DropStory[]> {
  const stories = (await Promise.all(FEEDS.map(readFeed))).flat();

  const byMarket = new Map<string, DropStory[]>();
  for (const story of stories) {
    const key = `${story.market}|${story.region}`;
    const list = byMarket.get(key) ?? [];
    list.push(story);
    byMarket.set(key, list);
  }
  for (const list of byMarket.values()) {
    list.sort((a, b) => score(b.title) - score(a.title) || b.published - a.published);
  }

  const order = Object.keys(PITCH);
  const groups = [...byMarket.entries()]
    .sort(([a], [b]) => order.indexOf(a.split("|")[0]) - order.indexOf(b.split("|")[0]))
    .map(([key, list]) => ({ list, cap: FOCUS.has(key.split("|")[0]) ? PER_MARKET : 1 }));

  const seen = new Set<string>();
  const picked: DropStory[] = [];
  // Round-robin so every market gets a seat before any gets a second.
  for (let round = 0; round < PER_MARKET; round++) {
    for (const { list, cap } of groups) {
      if (round >= cap) continue;
      const story = list.find((candidate) => !seen.has(candidate.href) && !seen.has(candidate.title.toLowerCase()));
      if (!story) continue;
      seen.add(story.href);
      seen.add(story.title.toLowerCase());
      picked.push(story);
    }
  }

  const withImage = async (story: DropStory) => (story.image ? story : { ...story, image: await pageImage(story.href) });
  const news = (await Promise.all(picked.map(withImage)))
    .filter((story) => story.image)
    .slice(0, LIMIT - TARGET_SLOTS);
  const targets = (await Promise.all(todaysTargets().map(withImage)))
    .filter((story) => story.image)
    .slice(0, TARGET_SLOTS);
  const mixed: DropStory[] = [];
  for (let i = 0; i < Math.max(news.length, targets.length); i++) {
    if (news[i]) mixed.push(news[i]);
    if (targets[i]) mixed.push(targets[i]);
  }
  return mixed;
}
