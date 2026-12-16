export type ShopQuote = {
  shop: string;
  price: number;
  currency: "EUR" | "USD";
  url: string;
  note?: string;
};

export type SeriesItem = {
  name: string;
  image: string;
  alt: string;
  url: string;
  quotes: ShopQuote[];
  priceNote?: string;
};

export const seriesItems: Record<string, SeriesItem> = {
  "gonggar-sports": {
    name: "Cougarcase hard-shell jacket",
    image: "/images/moodboard/projects/gonggar-jacket-cut.png",
    alt: "Gonggar Cougarcase hard-shell jacket, black with pale piping.",
    url: "https://gonggarsports.com/products/cougarcase-waterproof-breathable-hard-shell-jacket",
    quotes: [
      {
        shop: "Gonggar Sports",
        price: 140.9,
        currency: "USD",
        url: "https://gonggarsports.com/products/cougarcase-waterproof-breathable-hard-shell-jacket",
      },
    ],
    priceNote: "Listed on the brand shop in dollars. It isn’t on three European retailers, so there is no European average.",
  },
  "american-vintage": {
    name: "Hoktown fleece jacket",
    image: "/images/moodboard/projects/american-vintage-palmier.png",
    alt: "American Vintage Hoktown fleece jacket in palmier green.",
    url: "https://en.zalando.de/american-vintage-light-jacket-palmier-am221u02y-m11.html",
    quotes: [
      {
        shop: "Zalando",
        price: 185.99,
        currency: "EUR",
        url: "https://en.zalando.de/american-vintage-light-jacket-palmier-am221u02y-m11.html",
        note: "Germany · palmier",
      },
      {
        shop: "Zalando Ireland",
        price: 205,
        currency: "EUR",
        url: "https://www.zalando.ie/american-vintage-hoktown-fleece-jacket-granny-chine-am221u01e-m11.html",
        note: "Ireland · granny chine",
      },
      {
        shop: "La Redoute",
        price: 185,
        currency: "EUR",
        url: "https://www.laredoute.fr/ppdp/prod-602492210.aspx",
        note: "France · ecru",
      },
    ],
  },
  gregory: {
    name: "Aerolite 22L backpack",
    image: "/images/moodboard/projects/gregory-cut.png",
    alt: "Gregory Aerolite 22L hiking backpack in black.",
    url: "https://answear.hr/p/gregory-ruksak-za-trekking-aerolite-backpack-22l-crni-aerolite-backpack-22l-1774653",
    quotes: [
      {
        shop: "Bergfreunde",
        price: 69.66,
        currency: "EUR",
        url: "https://www.bergfreunde.de/gregory-aerolite-backpack-22-daypack/",
        note: "Germany",
      },
      {
        shop: "Answear",
        price: 68.99,
        currency: "EUR",
        url: "https://answear.hr/p/gregory-ruksak-za-trekking-aerolite-backpack-22l-crni-aerolite-backpack-22l-1774653",
        note: "Croatia",
      },
      {
        shop: "8a",
        price: 74.09,
        currency: "EUR",
        url: "https://8a.de/tagesrucksack-gregory-aerolite-backpack-22-l-black",
        note: "Germany",
      },
    ],
  },
};

export function money(amount: number, currency: "EUR" | "USD") {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function averageQuote(quotes: ShopQuote[]) {
  if (quotes.length < 2) return null;
  const currency = quotes[0]?.currency;
  if (!currency || quotes.some((quote) => quote.currency !== currency)) return null;
  const total = quotes.reduce((sum, quote) => sum + quote.price, 0);
  return { currency, price: Math.round((total / quotes.length) * 100) / 100 };
}
